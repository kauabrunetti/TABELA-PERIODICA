#!/usr/bin/env python3
"""Atualiza data/data.json da Tabela Periódica de Investimentos da K3.

Fontes: Banco Central (SGS), ANBIMA (arquivos públicos de índices), B3 (índices e
COTAHIST) e Tesouro dos EUA (Treasury 10 anos).
Só usa a biblioteca padrão do Python. Se alguma checagem falhar, o script termina
com erro e NÃO grava o arquivo: o site continua mostrando os últimos dados bons e o
GitHub avisa por e-mail que a execução falhou.
"""
import base64, datetime as dt, io, json, os, re, sys, time, urllib.error, urllib.request, zipfile
import xml.etree.ElementTree as ET

sys.stdout.reconfigure(line_buffering=True)
RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SAIDA = os.path.join(RAIZ, 'data', 'data.json')
UA = {'User-Agent': 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124 Safari/537.36',
      'Accept': '*/*'}
AVISOS = []

class SemDados(Exception):
    pass

def baixar(url, tentativas=6, timeout=60):
    # servidores como o do Banco Central às vezes saem do ar por alguns minutos (de madrugada,
    # por exemplo): tenta de novo com pausas crescentes, até ~5 minutos no total
    erro = None
    for i in range(tentativas):
        t0 = time.time()
        try:
            req = urllib.request.Request(url, headers=UA)
            with urllib.request.urlopen(req, timeout=timeout) as r:
                b = r.read()
            print(f'  ok {len(b)//1024:>6} KB {time.time()-t0:5.1f}s  {url[:110]}')
            return b
        except urllib.error.HTTPError as e:
            if e.code == 404:
                raise SemDados(url)
            erro = e
        except Exception as e:  # noqa
            erro = e
        print(f'  falhou ({type(erro).__name__}: {erro}) {time.time()-t0:5.1f}s  {url[:110]}')
        if i < tentativas - 1:
            time.sleep(min(90, 5 * 2 ** i))
    raise RuntimeError(f'Falha ao baixar {url}: {erro}')

# ---------------------------------------------------------------- Banco Central
def bcb(serie, ini, fim):
    """Lista [(date, float)] da série SGS entre ini e fim (date)."""
    out = []
    a = ini
    while a <= fim:
        b = min(fim, dt.date(a.year + 9, 12, 31))
        url = (f'https://api.bcb.gov.br/dados/serie/bcdata.sgs.{serie}/dados?formato=json'
               f'&dataInicial={a:%d/%m/%Y}&dataFinal={b:%d/%m/%Y}')
        try:
            js = json.loads(baixar(url))
        except SemDados:  # o BCB responde 404 quando não há valores no período
            js = []
        for x in js:
            d, m, y = map(int, x['data'].split('/'))
            out.append((dt.date(y, m, d), float(x['valor'])))
        a = b + dt.timedelta(days=1)
    return out

def bcb_ultimo(serie):
    js = json.loads(baixar(f'https://api.bcb.gov.br/dados/serie/bcdata.sgs.{serie}/dados/ultimos/1?formato=json'))
    d, m, y = map(int, js[-1]['data'].split('/'))
    return dt.date(y, m, d), float(js[-1]['valor'])

# ---------------------------------------------------------------- ANBIMA
def anbima(cod):
    """{date: número-índice} do arquivo histórico público da ANBIMA (xlsx)."""
    url = f'https://s3-data-prd-use1-precos.s3.us-east-1.amazonaws.com/arquivos/indices-historico/{cod}-HISTORICO.xls'
    z = zipfile.ZipFile(io.BytesIO(baixar(url)))
    ns = {'m': 'http://schemas.openxmlformats.org/spreadsheetml/2006/main'}
    ss = []
    if 'xl/sharedStrings.xml' in z.namelist():
        ss = [''.join(t.text or '' for t in si.iter('{%s}t' % ns['m']))
              for si in ET.fromstring(z.read('xl/sharedStrings.xml')).findall('m:si', ns)]
    sh = [n for n in z.namelist() if n.startswith('xl/worksheets/sheet')][0]
    out = {}
    for row in ET.fromstring(z.read(sh)).iter('{%s}row' % ns['m']):
        cel = {}
        for c in row.findall('m:c', ns):
            col = re.sub(r'\d', '', c.get('r'))
            v = c.find('m:v', ns)
            val = v.text if v is not None else None
            if c.get('t') == 's' and val is not None:
                val = ss[int(val)]
            cel[col] = val
        try:
            d = dt.date(1899, 12, 30) + dt.timedelta(days=int(float(cel['B'])))
            out[d] = float(cel['C'])
        except (KeyError, TypeError, ValueError):
            continue
    if len(out) < 100:
        raise RuntimeError(f'ANBIMA {cod}: arquivo sem dados')
    return out

# ---------------------------------------------------------------- B3
def b3_indice(indice, ano):
    """{date: valor} diário de um índice B3 no ano."""
    q = base64.b64encode(json.dumps({'index': indice, 'language': 'pt-br', 'year': str(ano)},
                                    separators=(',', ':')).encode()).decode()
    js = json.loads(baixar('https://sistemaswebb3-listados.b3.com.br/indexStatisticsProxy/IndexCall/GetPortfolioDay/' + q))
    out = {}
    for r in js.get('results', []):
        for m in range(1, 13):
            v = r.get(f'rateValue{m}')
            if v:
                try:
                    out[dt.date(ano, m, int(r['day']))] = float(v.replace('.', '').replace(',', '.'))
                except ValueError:
                    pass
    return out

def cotahist(nome, codigos):
    """{codigo: {date: preço de fechamento}} do arquivo COTAHIST da B3 (mercado à vista)."""
    z = zipfile.ZipFile(io.BytesIO(baixar('https://bvmf.bmfbovespa.com.br/InstDados/SerHist/' + nome, timeout=300)))
    alvo = {c.encode().ljust(12): c for c in codigos}
    out = {c: {} for c in codigos}
    with z.open(z.namelist()[0]) as f:
        for ln in f:
            if ln[:2] != b'01' or ln[24:27] != b'010':
                continue
            c = alvo.get(ln[12:24])
            if c:
                d = dt.date(int(ln[2:6]), int(ln[6:8]), int(ln[8:10]))
                out[c][d] = int(ln[108:121]) / 100
    return out

# ---------------------------------------------------------------- EUA
def fred_sp500():
    """Fechamento do S&P 500 (pontos). FRED primeiro; se não responder, Yahoo Finance."""
    try:
        txt = baixar('https://fred.stlouisfed.org/graph/fredgraph.csv?id=SP500', tentativas=2, timeout=25).decode()
        ult = [l.split(',') for l in txt.strip().splitlines()[1:] if l.split(',')[1] not in ('.', '')]
        return dt.date.fromisoformat(ult[-1][0]), float(ult[-1][1])
    except Exception as e:
        print('  FRED indisponível, usando Yahoo Finance:', e)
    try:
        js = json.loads(baixar('https://query2.finance.yahoo.com/v8/finance/chart/%5EGSPC?range=10d&interval=1d', tentativas=2, timeout=25))
        r = js['chart']['result'][0]
        pares = [(t, c) for t, c in zip(r['timestamp'], r['indicators']['quote'][0]['close']) if c]
        t, c = pares[-1]
        return dt.datetime.fromtimestamp(t, dt.timezone.utc).date(), float(c)
    except Exception as e:
        print('  Yahoo indisponível, usando Stooq:', e)
    txt = baixar('https://stooq.com/q/l/?s=%5Espx&f=sd2c&h&e=csv', tentativas=2, timeout=25).decode()
    lin = txt.strip().splitlines()[-1].split(',')
    return dt.date.fromisoformat(lin[1]), float(lin[2])

def treasury_10a(hoje):
    ref = hoje.replace(day=1)
    for k in range(3):
        if k:
            ref = (ref - dt.timedelta(days=1)).replace(day=1)
        url = ('https://home.treasury.gov/resource-center/data-chart-center/interest-rates/pages/xml'
               f'?data=daily_treasury_yield_curve&field_tdr_date_value_month={ref:%Y%m}')
        x = baixar(url).decode()
        pares = re.findall(r'NEW_DATE[^>]*>([^<]+)<[\s\S]*?BC_10YEAR[^>]*>([^<]+)<', x)
        if pares:
            d, v = pares[-1]
            return dt.date.fromisoformat(d[:10]), float(v)
    raise RuntimeError('Treasury: sem dados')

# ---------------------------------------------------------------- montagem
ANB = {'IRFM': 'IRFM', 'IMAB5': 'IMAB5', 'IMAB5P': 'IMAB5MAIS', 'IHFA': 'IHFA'}
B3I = {'IBOV': 'IBOVESPA', 'SMLL': 'SMLL', 'IDIV': 'IDIV', 'IFIX': 'IFIX'}
ETF = {'SPX': 'IVVB11', 'ACWI': 'ACWI11', 'GOLD': 'GOLD11', 'BTC': 'BITH11'}
# Bitcoin, ouro e renda variável global antes dos ETFs: retorno anual em R$ = preço internacional em US$
# (fechamento de 31/12, Yahoo Finance BTC-USD, GC=F e ACWI com dividendos) convertido pela PTAX de fim de ano.
# Valores fixos, conferidos em 17/12/2026.
HIST_FIXO = {"GOLD": {"2016": -9.4751, "2017": 15.2956, "2018": 14.6235, "2019": 23.6514, "2020": 60.7972, "2021": 3.6172, "2022": -6.6239, "2023": 5.2646, "2024": 63.0462, "2025": 46.0601}, "BTC": {"2016": 86.8183, "2017": 1390.9375, "2018": -69.0318, "2019": 99.9366, "2020": 419.7862, "2021": 71.4601, "2022": -66.5884, "2023": 136.9918, "2024": 182.7417, "2025": -16.772}, "ACWI": {"2016": -9.5279, "2017": 26.1989, "2018": 6.4458, "2019": 31.6829, "2020": 49.9906, "2021": 27.4255, "2022": -23.6915, "2023": 13.4536, "2024": 50.2244, "2025": 8.7748}}
ORDEM = ['CDI', 'IRFM', 'IMAB5', 'IMAB5P', 'IHFA', 'IBOV', 'SMLL', 'IDIV', 'IFIX', 'SPX', 'ACWI', 'GOLD', 'BTC']
MES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez']

def ultimo_ate(s, d):
    ks = [k for k in s if k <= d]
    return s[max(ks)] if ks else None

def main():
    hoje = dt.datetime.now(dt.timezone.utc).date()
    anterior = None
    if os.path.exists(SAIDA):
        anterior = json.load(open(SAIDA, encoding='utf-8'))

    # calendário de pregões do ano corrente (Ibovespa)
    Y = hoje.year
    ibov_y = b3_indice('IBOVESPA', Y)
    if not ibov_y:  # começo de janeiro, antes do 1º pregão
        Y -= 1
        ibov_y = b3_indice('IBOVESPA', Y)
    cal = sorted(ibov_y)
    if not cal:
        raise RuntimeError('Sem pregões no ano')
    ult = cal[-1]
    base = dt.date(Y - 1, 12, 31)
    print(f'Ano {Y}: {len(cal)} pregões, último {ult}')

    series = {}
    # B3 índices (ano anterior p/ base)
    for k, cod in B3I.items():
        s = b3_indice(cod, Y - 1)
        s.update(ibov_y if cod == 'IBOVESPA' else b3_indice(cod, Y))
        series[k] = s
    # ANBIMA
    anb_full = {k: anbima(c) for k, c in ANB.items()}
    for k in ANB:
        series[k] = anb_full[k]
    # ETFs
    et = cotahist(f'COTAHIST_A{Y}.ZIP', list(ETF.values()))
    eb = cotahist(f'COTAHIST_M12{Y - 1}.ZIP', list(ETF.values()))
    for k, c in ETF.items():
        s = dict(eb[c]); s.update(et[c]); series[k] = s
    # CDI e PTAX
    cdi = dict(bcb(12, dt.date(Y, 1, 1), ult))
    lvl = 100.0; cs = {base: lvl}
    for d in sorted(cdi):
        lvl *= 1 + cdi[d] / 100; cs[d] = lvl
    series['CDI'] = cs
    ptax = dict(bcb(1, dt.date(Y - 1, 12, 1), ult))
    ipca_y = {f'{d.year}-{d.month:02d}': v for d, v in bcb(433, dt.date(Y, 1, 1), ult)}

    D = {'dates': [base.isoformat()] + [d.isoformat() for d in cal], 'fx': [], 'levels': {}, 'asof': {}, 'ipca': ipca_y}
    fx0 = ultimo_ate(ptax, base)
    D['fx'].append(fx0); lf = fx0
    for d in cal:
        lf = ptax.get(d, lf); D['fx'].append(lf)
    for k in ORDEM:
        s = series[k]
        b = ultimo_ate(s, base)
        if b is None:
            raise RuntimeError(f'{k}: sem valor-base em {base}')
        arr = [round(b, 6)]; lv = b; lastd = None
        for d in cal:
            if d in s:
                lv = s[d]; lastd = d
            arr.append(round(lv, 6))
        D['levels'][k] = arr
        D['asof'][k] = lastd.isoformat() if lastd else base.isoformat()

    # ---- histórico (só recalcula na virada do ano ou se não existir)
    H = anterior.get('HIST') if anterior else None
    if not H or H['years'][-1] != Y - 1 or len(H['years']) < 10:
        print('Recalculando histórico de 10 anos')
        anos = list(range(Y - 10, Y))
        H = {'years': anos, 'ret': {k: [] for k in ['CDI', 'IRFM', 'IMAB5', 'IMAB5P', 'IHFA', 'IBOV', 'SMLL', 'IDIV', 'IFIX', 'SPX']},
             'ptax': {}, 'ipca': []}
        for a in anos:
            c = bcb(12, dt.date(a, 1, 1), dt.date(a, 12, 31)); p = 1.0
            for _, v in c: p *= 1 + v / 100
            H['ret']['CDI'].append(round((p - 1) * 100, 4))
            i = bcb(433, dt.date(a, 1, 1), dt.date(a, 12, 1)); p = 1.0
            for _, v in i: p *= 1 + v / 100
            H['ipca'].append(round((p - 1) * 100, 4))
        for a in [Y - 11] + anos:
            px = bcb(1, dt.date(a, 12, 1), dt.date(a, 12, 31))
            H['ptax'][str(a)] = px[-1][1]
        for k in ANB:
            s = anb_full[k]
            for a in anos:
                H['ret'][k].append(round((ultimo_ate(s, dt.date(a, 12, 31)) / ultimo_ate(s, dt.date(a - 1, 12, 31)) - 1) * 100, 4))
        for k, cod in B3I.items():
            fim = {}
            for a in [Y - 11] + anos:
                s = b3_indice(cod, a); fim[a] = s[max(s)]
            for a in anos:
                H['ret'][k].append(round((fim[a] / fim[a - 1] - 1) * 100, 4))
        fim = {}
        for a in [Y - 11] + anos:
            s = cotahist(f'COTAHIST_M12{a}.ZIP', ['IVVB11'])['IVVB11']; fim[a] = s[max(s)]
        for a in anos:
            H['ret']['SPX'].append(round((fim[a] / fim[a - 1] - 1) * 100, 4))
        for k in ('ACWI', 'GOLD', 'BTC'):
            H['ret'][k] = []
            for a in anos:
                if str(a) in HIST_FIXO[k]:
                    H['ret'][k].append(HIST_FIXO[k][str(a)])
                else:  # anos com ETF listado o ano inteiro
                    f1 = cotahist(f'COTAHIST_M12{a}.ZIP', [ETF[k]])[ETF[k]]
                    f0 = cotahist(f'COTAHIST_M12{a - 1}.ZIP', [ETF[k]])[ETF[k]]
                    H['ret'][k].append(round((f1[max(f1)] / f0[max(f0)] - 1) * 100, 4))
    for k in ('ACWI', 'GOLD', 'BTC'):  # arquivo antigo sem esses ativos no histórico
        if k not in H['ret'] and all(str(a) in HIST_FIXO[k] for a in H['years']):
            H['ret'][k] = [HIST_FIXO[k][str(a)] for a in H['years']]

    # ---- indicadores do topo
    sd, selic = bcb_ultimo(432)
    idt, ip12 = bcb_ultimo(13522)
    ant = anterior['IND'] if anterior else {}
    try:
        sdt, spx = fred_sp500(); spxdata = f'{sdt:%d/%m}'
    except Exception as e:
        AVISOS.append(f'S&P 500: {e}'); spx = ant.get('spx'); spxdata = ant.get('spxdata', '')
    try:
        udt, ust = treasury_10a(hoje); ustdata = f'{udt:%d/%m}'
    except Exception as e:
        AVISOS.append(f'Treasury: {e}'); ust = ant.get('ust10'); ustdata = ant.get('ust10data', '')
    I = {'asof': f'{ult:%d/%m/%Y}', 'selic': selic, 'ipca12': ip12, 'ipca12ref': f'{MES[idt.month - 1]}/{idt:%y}',
         'ptax': D['fx'][-1], 'ibov': D['levels']['IBOV'][-1], 'spx': spx, 'spxdata': spxdata,
         'ust10': ust, 'ust10data': ustdata}

    # ---- checagens
    erros = []
    for k, arr in D['levels'].items():
        # quedas/altas reais fortes acontecem (ex.: SMLL -26,9% em 26/10/2026); só barra o absurdo
        lim = 0.6 if k == 'BTC' else 0.4
        for j in range(1, len(arr)):
            v = abs(arr[j] / arr[j - 1] - 1) if arr[j - 1] > 0 else 9
            if arr[j] <= 0 or v > lim:
                erros.append(f'{k}: salto suspeito em {D["dates"][j]} ({arr[j - 1]} → {arr[j]})')
                break
            if v > 0.15 and j == len(arr) - 1:
                AVISOS.append(f'{k}: variação de {v:.1%} no último pregão, conferir')
        atraso = (ult - dt.date.fromisoformat(D['asof'][k])).days
        if atraso > 10:
            erros.append(f'{k}: último dado em {D["asof"][k]}, {atraso} dias antes do último pregão')
        elif atraso > 3:
            AVISOS.append(f'{k}: último dado em {D["asof"][k]}')
    for k, v in H['ret'].items():
        if len(v) != len(H['years']):
            erros.append(f'Histórico {k} incompleto')
    if anterior and D['dates'][0] == anterior['DATA']['dates'][0] and len(D['dates']) < len(anterior['DATA']['dates']):
        erros.append('Novo arquivo tem menos pregões que o anterior')
    for a in AVISOS:
        print('AVISO:', a)
    if erros:
        for e in erros:
            print('ERRO:', e)
        sys.exit(1)

    out = {'gerado': dt.datetime.now(dt.timezone.utc).strftime('%Y-%m-%dT%H:%M:%SZ'), 'DATA': D, 'HIST': H, 'IND': I}
    os.makedirs(os.path.dirname(SAIDA), exist_ok=True)
    with open(SAIDA, 'w', encoding='utf-8') as f:
        json.dump(out, f, ensure_ascii=False, separators=(',', ':'))
    n = len(D['dates']) - 1
    for k in ORDEM:
        print(f'{k:7s} no ano {(D["levels"][k][n] / D["levels"][k][0] - 1) * 100:8.2f}%  (até {D["asof"][k]})')
    print('Dólar   no ano', f'{(D["fx"][n] / D["fx"][0] - 1) * 100:8.2f}%')
    print('Indicadores:', I)

if __name__ == '__main__':
    main()
