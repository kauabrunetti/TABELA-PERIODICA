# Tabela Periódica de Investimentos · K3 Invest

Dados e atualização automática da tabela periódica exibida no site da K3.

## Como funciona
- `scripts/atualizar.py` busca os dados no Banco Central, ANBIMA, B3 (inclusive o S&P 500 em reais, pelo IVVB11) e Tesouro dos EUA e grava `data/data.json`.
- `.github/workflows/atualizar.yml` roda o script de segunda a sexta às 20h40 e de terça a sábado às 8h40 (horário de Brasília).
- A tabela no site lê `data/data.json` direto deste repositório. Se o arquivo não carregar, ela mostra os últimos dados embutidos.
- Se alguma fonte falhar ou algum número parecer errado, a execução falha **sem** gravar nada, e o GitHub avisa por e-mail.

## Pastas
- `data/data.json` – dados usados pela tabela (não editar à mão).
- `elementor/` – modelo para importar no Elementor e o código da tabela.

## Rodar manualmente
Aba **Actions** › **Atualizar dados da tabela** › **Run workflow**.
