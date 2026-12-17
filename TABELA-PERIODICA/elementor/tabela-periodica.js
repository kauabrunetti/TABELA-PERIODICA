(function(){
var host=document.getElementById('k3-tabela-periodica');
if(!host||host.shadowRoot)return;
if(!document.querySelector('link[data-k3tp-font]')){var l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=Wix+Madefor+Display:wght@400;500;600;700&display=swap';l.setAttribute('data-k3tp-font','');document.head.appendChild(l);}
var root=host.attachShadow({mode:'open'});

var CSS=`
:host{all:initial;display:block;width:100%}
*{box-sizing:border-box}
.k3{--navy:#1F294E;--ink:#212C40;--gold:#CFAF74;--txt:#666;--soft:#9DA5B5;--line:#E8EAEE;--head:"Wix Madefor Display",Montserrat,system-ui,sans-serif;--body:"DM Sans",system-ui,sans-serif;
 font-family:var(--body);color:var(--txt);font-size:17px;line-height:1.6;-webkit-font-smoothing:antialiased;width:100%;margin:0;padding:0;text-align:left}
button{font-family:inherit;margin:0}
.tag{display:inline-block;font-family:var(--head);font-size:12.5px;font-weight:600;letter-spacing:1px;text-transform:uppercase;color:var(--ink);border:1px solid var(--navy);border-radius:50px;padding:2px 20px}
h2{font-family:var(--head);font-size:50px;font-weight:500;line-height:1.08;color:var(--ink);margin:18px 0 10px;letter-spacing:-.015em}
.lead{margin:0;font-size:20px;color:var(--txt)}
.mm{font-family:var(--head);font-size:14px;font-weight:600;color:var(--navy);background:transparent;border:0;border-bottom:2px solid var(--gold);border-radius:0;padding:4px 0;cursor:pointer;letter-spacing:.2px}
.mm:hover{color:#B8862F}
.segrow{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;margin-top:18px}
.segrow .seg{margin-top:0}
.ind div{flex:1 1 22%}
@media (max-width:760px){.ind div{flex:1 1 45%}}
.seg{display:flex;gap:4px;flex-wrap:wrap;align-items:center}
.seg span{font-family:var(--head);font-size:12.5px;font-weight:600;letter-spacing:1px;text-transform:uppercase;color:var(--soft);margin-right:6px}
.seg button{font-family:var(--head);font-size:13.5px;font-weight:600;color:var(--navy);background:transparent;border:1px solid var(--line);border-radius:50px;padding:7px 14px;cursor:pointer}
.seg button[aria-pressed=true]{background:var(--navy);border-color:var(--navy);color:#fff}
.seg[hidden]{display:none}
.tright{display:flex;gap:18px;align-items:center;flex-wrap:wrap}
.cell.l2 b{white-space:normal;line-height:1.05;font-size:11.5px!important;letter-spacing:-.1px}
.cell.l2 span{margin-top:2px}
.cell.mix{background:#fff!important;color:var(--navy)!important;box-shadow:inset 0 0 0 2px var(--navy)}
.grid.sel .cell.on.mix{box-shadow:inset 0 0 0 2px var(--navy),0 0 0 2px var(--navy)}
.grid.sel .cell.on.sx{box-shadow:0 0 0 2px #212C40,0 8px 18px -8px rgba(31,41,78,.5)}
.col.cur{padding-left:8px;margin-left:4px;border-left:1px dashed #D5D8DE}
.col.cur .hd{background:#FBF6EC}
.lessons{margin-top:22px}
.lessons .lt{margin:0 0 10px;font-family:var(--head);font-size:12.5px;font-weight:600;letter-spacing:1px;text-transform:uppercase;color:var(--soft)}
.lgrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:12px}
.lc{border:1px solid var(--line);border-radius:14px;padding:14px 16px;background:#fff}
.lc .ln{display:inline-flex;width:24px;height:24px;border-radius:50%;background:var(--gold);color:var(--navy);font-family:var(--head);font-weight:700;font-size:13px;align-items:center;justify-content:center;margin-right:8px}
.lc b{font-family:var(--head);font-size:15px;font-weight:600;color:var(--ink)}
.lc p{margin:8px 0 0;font-size:14px;line-height:1.5;color:var(--txt)}
.cmp{margin-top:22px;padding:20px;border:1px solid var(--line);border-radius:16px;background:#FAFBFC}
.cmp[hidden]{display:none}
.cmp h4,.hz h4{margin:0 0 12px;font-family:var(--head);font-size:17px;font-weight:600;color:var(--ink)}
.cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:12px}
.cc{background:#fff;border:1px solid var(--line);border-top:4px solid;border-radius:12px;padding:14px 16px}
.cc b{display:block;font-family:var(--head);font-size:15px;font-weight:600;color:var(--ink)}
.cc strong{display:block;font-family:var(--head);font-size:24px;font-weight:600;margin-top:6px}
.cc small{display:block;font-size:12.5px;color:var(--soft)}
.cc ul{list-style:none;margin:10px 0 0;padding:0;font-size:13.5px;line-height:1.7;color:var(--txt)}
.cc em{font-style:normal;font-weight:600;color:var(--ink);font-variant-numeric:tabular-nums}
.cmp .ct{margin:18px 0 6px;font-family:var(--head);font-size:13.5px;font-weight:600;color:var(--ink)}
.cmp svg{width:100%;height:auto;display:block;font-family:var(--body);font-size:12px;fill:#7A8296}
.cl{display:flex;flex-wrap:wrap;gap:6px 18px;margin-top:6px;font-size:13px;color:var(--txt)}
.cl span{display:inline-flex;align-items:center;gap:6px}
.cl i{display:inline-block;width:18px;height:3px;border-radius:2px}
.cl i.ipl{background:repeating-linear-gradient(90deg,#C8473B 0 5px,transparent 5px 9px)}
.hz{margin-top:36px}
.hz .hs{margin:0 0 12px;font-size:14px;color:var(--soft)}
.hzw{overflow-x:auto}
.hz table{border-collapse:separate;border-spacing:4px;min-width:420px;width:100%;max-width:760px;font-size:13.5px}
.hz th{font-family:var(--head);font-size:12.5px;font-weight:600;letter-spacing:.5px;color:var(--soft);text-transform:uppercase;padding:4px 6px}
.hz td{text-align:center;padding:7px 6px;border-radius:6px;color:#212C40;font-variant-numeric:tabular-nums}
.hz td:first-child{text-align:left;background:transparent;white-space:nowrap;padding-left:0}
.hz td:first-child i{display:inline-block;width:11px;height:11px;border-radius:3px;margin-right:7px;vertical-align:-1px}
.hz tr.mx td:first-child{font-weight:600}
.disc2{margin:16px 0 0;font-size:13px;line-height:1.6;color:var(--soft)}
.tabs{display:flex;gap:2px;margin-top:34px;border-bottom:1px solid var(--line);overflow-x:auto;scrollbar-width:none}
.tabs::-webkit-scrollbar{display:none}
.tabs button{font-family:var(--head);font-size:14.5px;font-weight:600;color:var(--soft);background:transparent;border:0;border-bottom:3px solid transparent;padding:12px 16px 11px;cursor:pointer;white-space:nowrap}
.tabs button[aria-selected=true]{color:var(--navy);border-bottom-color:var(--gold)}
@media (max-width:480px){.tabs{gap:0}.tabs button{font-size:14px;padding:12px 9px 11px}.tabs button:first-child{padding-left:2px}}
.seg{margin-top:18px}
.toolbar{margin-top:16px!important}
[hidden]{display:none!important}
.amt{margin-top:20px}
.amt label{display:inline-flex;align-items:center;gap:8px;font-family:var(--head);font-size:14px;font-weight:600;color:var(--ink)}
.amt span{color:var(--soft);font-weight:500}
.amt input{font:inherit;font-weight:600;width:130px;padding:8px 12px;border:1px solid var(--line);border-radius:10px;color:var(--navy)}
.cchips{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px}
.cchips button{display:inline-flex;align-items:center;gap:7px;font-family:var(--head);font-size:13.5px;font-weight:600;color:var(--ink);background:#fff;border:1px solid var(--line);border-radius:50px;padding:7px 14px;cursor:pointer}
.cchips button i{width:11px;height:11px;border-radius:3px}
.cchips button[aria-pressed=true]{border-color:var(--navy);box-shadow:inset 0 0 0 1px var(--navy);background:#EEF0F5}
#info .hs{margin:22px 0 14px;font-size:14px;color:var(--soft)}
.igrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:12px}
.ic2{border:1px solid var(--line);border-top:4px solid;border-radius:12px;padding:14px 16px;background:#fff;display:flex;flex-direction:column}
.ic2 b{font-family:var(--head);font-size:16px;font-weight:600;color:var(--ink)}
.ic2 small{font-size:12.5px;color:var(--soft);margin-top:2px}
.ic2 p{margin:10px 0 0;font-size:14px;line-height:1.5;color:var(--txt)}
.ic2 dl{margin:10px 0 0;font-size:13.5px;line-height:1.5}
.ic2 dt{font-family:var(--head);font-size:11.5px;font-weight:600;letter-spacing:.8px;text-transform:uppercase;color:var(--soft);margin-top:8px}
.ic2 dd{margin:2px 0 0;color:var(--txt)}
.ic2 .nums{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:auto;padding-top:14px;font-size:12px;color:var(--soft)}
.ic2 .nums span{display:flex;flex-direction:column;background:#F6F7F9;border-radius:8px;padding:7px 9px}
.ic2 .nums em{font-style:normal;font-family:var(--head);font-size:15px;font-weight:600;color:var(--ink)}

#indnote,#note{display:none!important}
.dl{font-family:var(--head);font-size:13px;font-weight:600;letter-spacing:.5px;color:var(--navy);background:transparent;border:1px solid var(--navy);border-radius:50px;padding:7px 18px;cursor:pointer}
.dl:hover{background:#EEF0F5}
.dl[disabled]{opacity:.5;cursor:wait}
.toolbar{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:16px;margin-top:40px;padding-bottom:22px;border-bottom:1px solid var(--line)}
.pills{display:flex;gap:8px;flex-wrap:wrap}
.pills button{font-family:var(--head);font-size:13.5px;font-weight:600;letter-spacing:1px;text-transform:uppercase;color:var(--ink);background:transparent;border:1px solid var(--navy);border-radius:50px;padding:10px 22px;cursor:pointer;transition:background .2s,color .2s}
.pills button:hover{background:#EEF0F5}
.pills button[aria-pressed=true]{background:var(--navy);color:#fff}
.toggle{display:inline-flex;border:1px solid var(--navy);border-radius:50px;padding:3px}
.toggle button{font-family:var(--head);font-size:13.5px;font-weight:600;letter-spacing:1px;color:var(--ink);background:transparent;border:0;border-radius:50px;padding:7px 16px;cursor:pointer}
.toggle button[aria-pressed=true]{background:var(--navy);color:#fff}
.sub{margin-top:14px}
.sub[hidden]{display:none}
.chips{display:flex;gap:4px;overflow-x:auto;scrollbar-width:none}
.chips::-webkit-scrollbar{display:none}
.chips button{font-family:var(--head);font-size:13.5px;font-weight:600;color:var(--soft);background:transparent;border:0;border-radius:50px;padding:6px 12px;cursor:pointer;white-space:nowrap}
.chips button:hover:not(:disabled){color:var(--ink)}
.chips button[aria-pressed=true]{background:var(--gold);color:var(--navy)}
.chips button:disabled{color:#D5D8DE;cursor:default}
.board{position:relative;margin-top:26px}
.ctx{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:baseline;gap:6px;margin-bottom:12px}
.ctx h3{margin:0;font-family:var(--head);font-size:12.5px;font-weight:600;letter-spacing:1px;text-transform:uppercase;color:var(--ink)}
.ctx p{margin:0;font-size:13.5px;color:var(--soft)}
.scroll{overflow-x:auto;padding:2px 8px 8px 2px;scrollbar-width:thin}
.grid{display:grid;gap:6px;min-width:min-content}
.col{display:flex;flex-direction:column;gap:5px;min-width:84px}
.col.sum{padding-left:8px;margin-left:4px;border-left:1px solid var(--line)}
.hd{height:52px;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;font-family:var(--head);font-size:12.5px;font-weight:600;letter-spacing:1px;text-transform:uppercase;color:var(--ink);line-height:1.3;border-radius:50px}
.hd small{font-family:var(--body);font-size:11.5px;font-weight:400;letter-spacing:0;text-transform:none;color:var(--soft)}
.col.sum .hd{background:var(--navy);color:#fff}
.col.sum .hd small{color:var(--gold)}
.cell{position:relative;height:50px;border-radius:8px;display:flex;flex-direction:column;justify-content:center;align-items:center;cursor:pointer;transition:box-shadow .15s,opacity .2s;line-height:1.2}
.cell b{font-family:var(--head);font-size:13px;font-weight:600;white-space:nowrap;letter-spacing:0;max-width:100%;overflow:hidden;text-overflow:ellipsis;padding:0 4px}
.col.sum .cell b{font-size:12px;padding:0 2px}
.cell span{font-size:12.5px;font-variant-numeric:tabular-nums;opacity:.92;font-weight:500;margin-top:1px}
.cell:hover{box-shadow:0 6px 14px -6px rgba(31,41,78,.45);transform:translateY(-1px)}
.cell{transition:box-shadow .15s,opacity .2s,transform .15s}
.grid.sel .cell{opacity:.16}
.grid.sel .cell.on{opacity:1;box-shadow:0 0 0 2px var(--navy),0 8px 18px -8px rgba(31,41,78,.5);z-index:2}
.grid.sel .cell.on.s2{box-shadow:0 0 0 2px #B8862F,0 8px 18px -8px rgba(31,41,78,.5)}
.grid.sel .cell.on.s3{box-shadow:0 0 0 2px #7A8296,0 8px 18px -8px rgba(31,41,78,.5)}
.col{position:relative}
.wl{position:absolute;left:-3px;right:-3px;height:3px;border-radius:2px;background:#C8473B;z-index:3;pointer-events:none}
.wl:before{content:"";position:absolute;left:-2px;top:-2px;width:7px;height:7px;border-radius:50%;background:#C8473B}
.poscol{display:flex;flex-direction:column;gap:5px;min-width:60px;position:sticky;left:-2px;z-index:4;background:#fff;box-shadow:6px 0 6px -6px rgba(31,41,78,.18)}
.poscol .hd{font-size:10.5px;letter-spacing:0;color:var(--soft)}
.grid.dense .cell b{font-size:12px;padding:0 1px;letter-spacing:-.15px}
.grid.dense .cell span{font-size:12px}
.grid.dense .col.sum .cell b{font-size:11.5px}
.pos{height:50px;display:flex;flex-direction:column;align-items:center;justify-content:center;font-family:var(--head);font-size:14.5px;font-weight:600;color:var(--ink);line-height:1.1}
.pos small{font-family:var(--body);font-size:10px;font-weight:500;color:var(--soft);letter-spacing:.2px;text-transform:uppercase}
.poscol .ref{border-top:1px solid var(--line);font-size:11px;text-align:center}
.ind{display:flex;flex-wrap:wrap;gap:0;margin-top:26px;border:1px solid var(--line);border-radius:14px;overflow:hidden}
.ind div{flex:1 1 140px;padding:12px 16px;border-right:1px solid var(--line)}
.ind div:last-child{border-right:0}
.ind small{display:block;font-family:var(--head);font-size:11.5px;font-weight:600;letter-spacing:.8px;text-transform:uppercase;color:var(--soft)}
.ind b{display:block;font-family:var(--head);font-size:20px;font-weight:600;color:var(--ink);line-height:1.3;font-variant-numeric:tabular-nums}
.ind i{font-style:normal;font-size:12px;color:var(--soft)}
.indnote{margin:6px 0 0;font-size:12.5px;color:var(--soft)}
.help{display:flex;flex-wrap:wrap;align-items:center;gap:8px 18px;margin:0 0 12px;font-size:13.5px;color:var(--txt)}
.help .wlk{display:inline-flex;align-items:center;gap:7px}
.help .wlk i{display:inline-block;width:22px;height:3px;border-radius:2px;background:#C8473B}
.help button{font-family:var(--head);font-size:12.5px;font-weight:600;letter-spacing:.5px;color:var(--navy);background:#EEF0F5;border:0;border-radius:50px;padding:5px 12px;cursor:pointer}
.help button[hidden]{display:none}
.note{margin:10px 0 0;font-size:13.5px;color:var(--soft)}
.note:empty{display:none}
@media (max-width:760px){.ind div{flex-basis:45%;border-bottom:1px solid var(--line)}}

.ref{height:40px;margin-top:2px;display:flex;flex-direction:column;justify-content:center;align-items:center;font-size:12px;color:var(--soft);line-height:1.2;border-top:1px solid var(--line)}
.ref b{font-weight:700;color:var(--ink)}
.ghost{flex:1;min-height:200px;border:1px dashed var(--line);border-radius:6px;display:flex;align-items:center;justify-content:center;text-align:center;font-size:14.5px;color:var(--soft);padding:12px}
.grid.wide .cell{flex-direction:row;justify-content:flex-start;gap:14px;padding:0 16px;height:50px}
.grid.wide .cell em{font-style:normal;font-family:var(--head);font-size:13.5px;font-weight:600;width:26px;opacity:.7}
.grid.wide .cell b{font-size:14.5px}
.grid.wide .cell i{font-style:normal;font-size:14.5px;opacity:.8}
.grid.wide .cell span{margin-left:auto;font-family:var(--head);font-size:15.5px;font-weight:600;opacity:1}
.grid.wide .col.sum,.col.sum.solo{border-left:0;padding-left:0;margin-left:0}
.pair{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:0 16px}
.half{display:flex;flex-direction:column;gap:5px}
@media (max-width:760px){.pair{grid-template-columns:minmax(0,1fr)}.half+.half{margin-top:5px}}
.grid.wide .ref{flex-direction:row;justify-content:space-between;padding:0 16px;font-size:14.5px}
.legend{display:flex;flex-wrap:wrap;gap:6px 22px;margin-top:18px;font-size:13.5px;color:var(--txt)}
.legend span{display:inline-flex;align-items:center;gap:6px}
.legend .lg{display:flex;flex-wrap:wrap;align-items:center;gap:4px 14px}
.legend .lg b{font-family:var(--head);font-weight:600;color:var(--ink);font-size:12.5px;letter-spacing:.5px;text-transform:uppercase}
.legend i{width:10px;height:10px;border-radius:3px}
.tip{position:absolute;pointer-events:none;background:var(--navy);color:#fff;font-size:14px;line-height:1.55;padding:12px 14px;border-radius:10px;box-shadow:0 12px 28px rgba(31,41,78,.25);opacity:0;transition:opacity .12s;z-index:30;max-width:240px}
.tip strong{font-family:var(--head);font-weight:600}
.tip .v{color:var(--gold);font-weight:700}
details{margin-top:36px;border-top:1px solid var(--line);border-bottom:1px solid var(--line)}
summary{list-style:none;cursor:pointer;display:flex;align-items:center;justify-content:space-between;padding:16px 0;font-family:var(--head);font-size:13.5px;font-weight:600;letter-spacing:1px;text-transform:uppercase;color:var(--ink)}
summary::-webkit-details-marker{display:none}
summary:after{content:"+";font-size:22px;font-weight:400;color:var(--navy);transition:transform .2s}
details[open] summary:after{transform:rotate(45deg)}
.inner{padding:0 0 20px;overflow-x:auto;font-size:15.5px}
ul{margin:0 0 16px;padding-left:18px;line-height:1.7}
table{width:100%;border-collapse:collapse;font-size:14.5px}
th{text-align:left;font-family:var(--head);font-size:12.5px;font-weight:600;letter-spacing:1px;text-transform:uppercase;color:var(--soft);padding:6px 8px;border-bottom:1px solid var(--line)}
td{padding:7px 8px;border-bottom:1px solid var(--line)}
.sw{display:inline-block;width:9px;height:9px;border-radius:3px;margin-right:8px}
.disc{margin:14px 0 0;font-size:13px;line-height:1.6;color:var(--soft)}
.sources{margin-top:36px;padding-top:24px;border-top:1px solid var(--line)}
.slbl{font-family:var(--head);font-size:12.5px;font-weight:600;letter-spacing:1px;text-transform:uppercase;color:var(--ink)}
.slist{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;margin-top:14px}
.src{display:flex;align-items:center;gap:14px;padding:16px 18px;border:1px solid var(--line);border-radius:14px;background:#fff}
.ic{width:44px;height:44px;flex:none;border-radius:50%;background:#EEF0F5;color:var(--navy);display:flex;align-items:center;justify-content:center}
.src b{display:block;font-family:var(--head);font-size:15.5px;font-weight:600;color:var(--ink);line-height:1.3}
.src small{display:block;font-size:14px;color:var(--txt);line-height:1.4;margin-top:2px}
.cell.pend{background:#F4F5F7;color:#A9AFBB;cursor:default}
.cell.pend:hover{box-shadow:none;transform:none}
.col.pend .hd{color:var(--soft)}
.hd .run{font-style:normal;font-family:var(--body);font-size:11px;font-weight:700;letter-spacing:.5px;text-transform:uppercase;color:#9A7A3E;margin-top:1px}
.col.part .hd{background:#FBF6EC}
@media (max-width:760px){.slist{grid-template-columns:minmax(0,1fr)}}
@media (max-width:900px){h2{font-size:38px}}
@media (max-width:520px){h2{font-size:30px}.lead{font-size:17px}.pills button{padding:8px 14px;font-size:12.5px}}
`;

var HTML=`
<div class="k3">
 <div class="head">
  <span class="tag">Rentabilidade</span>
  <h2>Tabela periódica<br>de investimentos.</h2>
  <p class="lead">Quanto rendeu cada tipo de investimento, do melhor para o pior em cada período.</p>
 </div>
 <div class="ind" id="ind"></div>
 <p class="indnote" id="indnote"></p>
 <nav class="tabs" id="tabs"><button data-t="rank">Tabela</button><button data-t="cmp">Simular</button><button data-t="edu">Lições</button><button data-t="info">Investimentos</button></nav>
 <div class="segrow"><div class="seg" id="seg"></div><button class="dl" id="dl" type="button">Baixar imagem</button></div>
 <div id="p-rank">
 <button class="mm" id="mm" type="button" hidden></button>
 <div class="sub" id="monthCtl" hidden><div class="chips" id="months"></div></div>
 <div class="sub" id="yearCtl" hidden><div class="chips" id="spans"></div></div>
 <section class="board">
  <div class="ctx"><h3 id="ctxT"></h3><p id="ctxS"></p></div>
  <div class="help"><span>Toque ou clique em um investimento para destacá-lo.</span><span class="wlk" id="wlk"><i></i>Linha d'água: inflação do período. Acima dela, ganhou da inflação.</span><button id="clr" hidden>Limpar destaque</button></div>
  <div class="scroll"><div class="grid" id="grid"></div></div>
  <div class="tip" id="tip"></div>
  <div class="legend" id="legend"></div>
  <p class="note" id="note"></p>
 </section>
 </div>
 <div id="p-cmp" hidden><div class="amt"><label>Valor inicial <span>R$</span><input id="amt" inputmode="numeric" value="10.000" aria-label="Valor inicial em reais"></label></div><div class="cchips" id="cchips"></div><div class="cmp" id="cmp"></div></div>
 <div id="p-edu" hidden><div class="lessons" id="lessons"></div><section class="hz" id="hz"></section></div>
 <div id="p-info" hidden><div id="info"></div></div>
 <p class="disc2">Rentabilidade passada não representa garantia de rentabilidade futura. Conteúdo educativo, com retornos brutos em reais, sem descontar impostos e taxas; não é recomendação de investimento.</p>
 <div class="sources"><span class="slbl">Fontes</span><div class="slist">
  <div class="src"><span class="ic"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 21h18M4 10h16M6 10v8M10 10v8M14 10v8M18 10v8M12 3l8 5H4z"/></svg></span><div><b>Banco Central do Brasil</b><small>Pós-fixado (CDI), dólar e inflação (IPCA)</small></div></div>
  <div class="src"><span class="ic"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20h16"/><path d="M4 16l4.5-5 4 3L20 6"/><path d="M15.5 6H20v4.5"/></svg></span><div><b>ANBIMA</b><small>Prefixado, inflação e multimercado</small></div></div>
  <div class="src"><span class="ic"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 3v4M7 15v6M17 3v2M17 13v8M12 5v3M12 18v3"/><rect x="5" y="7" width="4" height="8" rx="1"/><rect x="10" y="8" width="4" height="10" rx="1"/><rect x="15" y="5" width="4" height="8" rx="1"/></svg></span><div><b>B3</b><small>Bolsa, dividendos, imobiliário, EUA, ouro e bitcoin</small></div></div>
 </div></div>
</div>`;
root.innerHTML='<style>'+CSS+'</style>'+HTML;
var $=function(s){return root.querySelector(s)},$$=function(s){return root.querySelectorAll(s)};

var FAMILIES={
 rf:{dot:'#A9BAE0',name:'Renda fixa',ink:'#1F294E',shades:['#BCC9E8','#A9BAE0','#C9D4EE','#B2C2E4']},
 fd:{dot:'#F1C3A4',name:'Fundos',ink:'#5E2A12',shades:['#F1C3A4']},
 rv:{dot:'#9ED3BA',name:'Renda variável',ink:'#113F33',shades:['#AEDCC6','#9ED3BA','#BDE3D0','#A6D7C0']},
 in:{dot:'#F1B5C8',name:'Internacional',ink:'#5A1A30',shades:['#F1B5C8']},
 al:{dot:'#E8C682',name:'Alternativos',ink:'#4A3510',shades:['#EED29B','#E8C682','#F3DDB2']}
};
var ALL=[
 {id:'CDI',short:'Pós-fixado',sig:'CDI',cls:'Pós-fixado',fam:'rf',index:'CDI',what:'Taxa de referência do mercado interbancário',ccy:'BRL',src:'Banco Central (SGS)'},
 {id:'IRFM',short:'Prefixado',sig:'IRF-M',cls:'Prefixado',fam:'rf',index:'IRF-M',what:'Títulos públicos prefixados',ccy:'BRL',src:'ANBIMA'},
 {id:'IMAB5',short:'Inflação curta',sig:'IMA-B 5',cls:'Inflação curta (IPCA+ até 5 anos)',fam:'rf',index:'IMA-B 5',what:'Títulos públicos IPCA+ até 5 anos',ccy:'BRL',src:'ANBIMA'},
 {id:'IMAB5P',short:'Inflação longa',sig:'IMA-B 5+',cls:'Inflação longa (IPCA+ acima de 5 anos)',fam:'rf',index:'IMA-B 5+',what:'Títulos públicos IPCA+ acima de 5 anos',ccy:'BRL',src:'ANBIMA'},
 {id:'IHFA',short:'Multimercado',sig:'IHFA',cls:'Fundos multimercado',fam:'fd',index:'IHFA',what:'Desempenho médio dos fundos multimercado',ccy:'BRL',src:'ANBIMA'},
 {id:'IBOV',short:'Bolsa Brasil',sig:'Ibovespa',cls:'Bolsa brasileira',fam:'rv',index:'Ibovespa',what:'Ações mais negociadas da B3',ccy:'BRL',src:'B3'},
 {id:'SMLL',short:'Small caps',sig:'SMLL',cls:'Empresas menores da bolsa',fam:'rv',index:'SMLL',what:'Empresas de menor capitalização',ccy:'BRL',src:'B3'},
 {id:'IDIV',short:'Dividendos',sig:'IDIV',cls:'Ações pagadoras de dividendos',fam:'rv',index:'IDIV',what:'Maiores pagadoras de proventos',ccy:'BRL',src:'B3'},
 {id:'IFIX',short:'Imobiliário',sig:'IFIX',cls:'Fundos imobiliários',fam:'rv',index:'IFIX',what:'FIIs negociados na B3',ccy:'BRL',src:'B3'},
 {id:'SPX',short:'Bolsa EUA',sig:'S&P 500',cls:'Bolsa americana',fam:'in',index:'S&P 500 via ETF IVVB11',what:'500 maiores empresas americanas',ccy:'BRL',src:'B3 (cotação do IVVB11)'},
 {id:'ACWI',short:'Renda variável global',sig:'ACWI11',cls:'Renda variável global',fam:'in',index:'MSCI ACWI via ETF ACWI11',what:'Ações de empresas do mundo inteiro',ccy:'BRL',src:'B3 (cotação do ACWI11)'},
 {id:'USD',short:'Dólar',sig:'PTAX',cls:'Dólar',fam:'al',index:'PTAX venda',what:'Variação do dólar frente ao real',ccy:'—',src:'Banco Central (PTAX)',fx:true},
 {id:'GOLD',short:'Ouro',sig:'GOLD11',cls:'Ouro',fam:'al',index:'Ouro via ETF GOLD11',what:'Preço do ouro',ccy:'BRL',src:'B3 (cotação do GOLD11)'},
 {id:'BTC',short:'Bitcoin',sig:'BITH11',cls:'Bitcoin',fam:'al',index:'Bitcoin via ETF BITH11',what:'Preço do bitcoin',ccy:'BRL',src:'B3 (cotação do BITH11)'}
];
var COR={CDI:'#B7CBF0',IRFM:'#8FA4DC',IMAB5:'#9DD6E6',IMAB5P:'#BDAEE6',IHFA:'#F2B9A2',IBOV:'#8FD1A9',SMLL:'#C6E39A',IDIV:'#A2DACB',IFIX:'#D8C3A8',SPX:'#F2B3C8',ACWI:'#E2A6DA',USD:'#C9CFDA',GOLD:'#EFC86F',BTC:'#F5A766'};
ALL.forEach(function(a){a.bg=COR[a.id];a.ink=FAMILIES[a.fam].ink});var ASSETS=ALL.slice();

/* ===== DADOS REAIS · fontes: Banco Central (SGS), ANBIMA Data, B3 ===== */
var DEMO=false;
var DATA={"dates":["2025-12-31","2026-01-02","2026-01-05","2026-01-06","2026-01-07","2026-01-08","2026-01-09","2026-01-12","2026-01-13","2026-01-14","2026-01-15","2026-01-16","2026-01-19","2026-01-20","2026-01-21","2026-01-22","2026-01-23","2026-01-26","2026-01-27","2026-01-28","2026-01-29","2026-01-30","2026-02-02","2026-02-03","2026-02-04","2026-02-05","2026-02-06","2026-02-09","2026-02-10","2026-02-11","2026-02-12","2026-02-13","2026-02-18","2026-02-19","2026-02-20","2026-02-23","2026-02-24","2026-02-25","2026-02-26","2026-02-27","2026-03-02","2026-03-03","2026-03-04","2026-03-05","2026-03-06","2026-03-09","2026-03-10","2026-03-11","2026-03-12","2026-03-13","2026-03-16","2026-03-17","2026-03-18","2026-03-19","2026-03-20","2026-03-23","2026-03-24","2026-03-25","2026-03-26","2026-03-27","2026-03-30","2026-03-31","2026-04-01","2026-04-02","2026-04-06","2026-04-07","2026-04-08","2026-04-09","2026-04-10","2026-04-13","2026-04-14","2026-04-15","2026-04-16","2026-04-17","2026-04-20","2026-04-22","2026-04-23","2026-04-24","2026-04-27","2026-04-28","2026-04-29","2026-04-30","2026-05-04","2026-05-05","2026-05-06","2026-05-07","2026-05-08","2026-05-11","2026-05-12","2026-05-13","2026-05-14","2026-05-15","2026-05-18","2026-05-19","2026-05-20","2026-05-21","2026-05-22","2026-05-25","2026-05-26","2026-05-27","2026-05-28","2026-05-29","2026-06-01","2026-06-02","2026-06-03","2026-06-05","2026-06-08","2026-06-09","2026-06-10","2026-06-11","2026-06-12","2026-06-15","2026-06-16","2026-06-17","2026-06-18","2026-06-19","2026-06-22","2026-06-23","2026-06-24","2026-06-25","2026-06-26","2026-06-29","2026-06-30","2026-07-01","2026-07-02","2026-07-03","2026-07-06","2026-07-07","2026-07-08","2026-07-09","2026-07-10","2026-07-13","2026-07-14","2026-07-15","2026-07-16","2026-07-17","2026-07-20","2026-07-21","2026-07-22","2026-07-23","2026-07-24","2026-07-27","2026-07-28","2026-07-29","2026-07-30","2026-07-31","2026-08-03","2026-08-04","2026-08-05","2026-08-06","2026-08-07","2026-08-10","2026-08-11","2026-08-12","2026-08-13","2026-08-14","2026-08-17","2026-08-18","2026-08-19","2026-08-20","2026-08-21","2026-08-24","2026-08-25","2026-08-26","2026-08-27","2026-08-28","2026-08-31","2026-09-01","2026-09-02","2026-09-03","2026-09-04","2026-09-08","2026-09-09","2026-09-10","2026-09-11","2026-09-14","2026-09-15","2026-09-16","2026-09-17","2026-09-18","2026-09-21","2026-09-22","2026-09-23","2026-09-24","2026-09-25","2026-09-28","2026-09-29","2026-09-30","2026-10-01","2026-10-02","2026-10-05","2026-10-06","2026-10-07","2026-10-08","2026-10-09","2026-10-13","2026-10-14","2026-10-15","2026-10-16","2026-10-19","2026-10-20","2026-10-21","2026-10-22","2026-10-23","2026-10-26","2026-10-27","2026-10-28","2026-10-29","2026-10-30","2026-11-03","2026-11-04","2026-11-05","2026-11-06","2026-11-09","2026-11-10","2026-11-11","2026-11-12","2026-11-13","2026-11-16","2026-11-17","2026-11-18","2026-11-19","2026-11-23","2026-11-24","2026-11-25","2026-11-26","2026-11-27","2026-11-30","2026-12-01","2026-12-02","2026-12-03","2026-12-04","2026-12-07","2026-12-08","2026-12-09","2026-12-10","2026-12-11","2026-12-14"],"fx":[5.5024,5.4372,5.4351,5.3797,5.388,5.386,5.3707,5.376,5.3764,5.3795,5.3846,5.3798,5.3653,5.379,5.3368,5.3118,5.2879,5.276,5.2392,5.1838,5.1956,5.2301,5.2587,5.2236,5.2359,5.258,5.2341,5.1943,5.2021,5.1836,5.1674,5.2288,5.2349,5.2257,5.2006,5.1635,5.1682,5.144,5.1382,5.1495,5.2001,5.287,5.2091,5.2447,5.2878,5.2139,5.1622,5.1596,5.2051,5.2541,5.2647,5.2022,5.2112,5.2587,5.28,5.244,5.2599,5.2275,5.2308,5.2376,5.2353,5.2194,5.1606,5.1655,5.1532,5.1625,5.0899,5.0821,5.0229,5.0244,4.9806,4.9928,5.0007,4.9695,4.9844,4.9653,4.9539,5.0083,4.97,4.9878,4.9985,4.9886,4.9587,4.9242,4.9274,4.917,4.8999,4.8973,4.8977,4.9118,4.9809,5.0654,5.0093,5.0378,5.0301,5.0077,5.014,5.0072,5.0211,5.0579,5.0517,5.0569,5.0303,5.016,5.0415,5.1244,5.1695,5.1693,5.1763,5.1478,5.0827,5.043,5.078,5.0641,5.1613,5.1442,5.1395,5.1743,5.2098,5.1892,5.1695,5.1717,5.1766,5.195,5.1945,5.1717,5.167,5.1458,5.1552,5.1329,5.1088,5.1183,5.0742,5.0727,5.0975,5.1176,5.0894,5.078,5.0638,5.0807,5.0666,5.1005,5.1177,5.1217,5.0739,5.0773,5.0723,5.1053,5.1154,5.1017,5.0908,5.0963,5.1285,5.1639,5.1859,5.2236,5.2014,5.2043,5.1714,5.1862,5.1625,5.1512,5.149,5.1604,5.1642,5.2005,5.1816,5.157,5.1273,5.0962,5.1253,5.0856,5.0979,5.1149,5.0918,5.1696,5.149,5.1527,5.1521,5.1575,5.1117,5.1161,5.1414,5.1795,5.1991,5.2132,5.2204,5.1809,5.2079,5.2238,4.9859,4.9698,4.9935,5.0119,4.9892,5.0096,5.0441,5.0521,5.0826,5.0564,5.014,5.0277,5.0383,5.0377,5.5007,5.3346,5.342,5.3744,5.4212,5.4935,5.4778,5.4621,5.5013,5.5146,5.584,5.5606,5.6143,5.6518,5.7324,5.7851,5.8102,5.8889,5.9708,5.8573,5.8825,5.7446,5.543,5.5501,5.5686,5.5912,5.6065,5.6934,5.6706,5.7726,5.6853,5.7344,5.7407,5.7686],"levels":{"CDI":[100.0,100.055131,100.110292,100.165484,100.220706,100.275959,100.331242,100.386556,100.4419,100.497275,100.55268,100.608115,100.663582,100.719079,100.774606,100.830164,100.885753,100.941372,100.997022,101.052703,101.108414,101.164156,101.219929,101.275733,101.331567,101.387432,101.443328,101.499255,101.555212,101.611201,101.66722,101.72327,101.779351,101.835463,101.891606,101.94778,102.003985,102.06022,102.116487,102.172785,102.229114,102.285474,102.341865,102.398287,102.45474,102.511224,102.56774,102.624287,102.680864,102.737473,102.794114,102.850785,102.907488,102.963331,103.019205,103.07511,103.131045,103.18701,103.243005,103.299031,103.355087,103.411174,103.467291,103.523439,103.579617,103.635825,103.692064,103.748334,103.804634,103.860964,103.917326,103.973717,104.03014,104.086593,104.143076,104.199591,104.256136,104.312711,104.369318,104.425955,104.482622,104.538416,104.59424,104.650093,104.705976,104.761889,104.817832,104.873805,104.929807,104.98584,105.041902,105.097995,105.154117,105.210269,105.266452,105.322664,105.378906,105.435178,105.491481,105.547813,105.604176,105.660568,105.716991,105.773444,105.829927,105.88644,105.942984,105.999557,106.056161,106.112795,106.169459,106.226154,106.282878,106.339634,106.395495,106.451385,106.507305,106.563255,106.619233,106.675242,106.731279,106.787346,106.843443,106.899569,106.955724,107.011909,107.068123,107.124367,107.180641,107.236944,107.293277,107.349639,107.406031,107.462452,107.518903,107.575384,107.631894,107.688434,107.745004,107.801604,107.858233,107.914892,107.971581,108.028299,108.085048,108.141826,108.198634,108.255472,108.312339,108.368294,108.424277,108.480289,108.536329,108.592399,108.648498,108.704626,108.760783,108.816969,108.873183,108.929427,108.9857,109.042002,109.098333,109.154694,109.211083,109.267501,109.323949,109.380426,109.436932,109.493467,109.550031,109.606625,109.663247,109.719899,109.776581,109.833291,109.890031,109.9468,110.00264,110.058508,110.114405,110.17033,110.226283,110.282265,110.338275,110.394314,110.450381,110.506476,110.5626,110.618753,110.674934,110.731143,110.787381,110.843648,110.899943,110.956267,111.01262,111.069001,111.125411,111.181849,111.238316,111.294812,111.351336,111.407889,111.464471,111.521082,111.577721,111.634389,111.691086,111.747812,111.804566,111.861349,111.918162,111.975003,112.031872,112.088771,112.145699,112.202655,112.259641,112.316655,112.373699,112.430771,112.487872,112.545003,112.602162,112.65935,112.716568,112.773814,112.83109,112.888395,112.945728,113.003091,113.060483,113.117904,113.175355,113.232834,113.290343,113.347881],"IRFM":[21605.917558,21678.439525,21694.771829,21707.824485,21707.397605,21725.07885,21713.334933,21752.463232,21766.817031,21753.267389,21749.874402,21702.501588,21729.822887,21707.294602,21761.401876,21804.481844,21834.105845,21866.11545,21941.847791,21978.046248,22020.685047,22029.960841,22005.706875,22046.990004,22027.165192,22044.17973,22041.175573,22080.939905,22075.551042,22088.250492,22111.712441,22134.090687,22167.955879,22148.708996,22191.424109,22203.49371,22230.244566,22245.840112,22273.19981,22247.126895,22224.605682,22149.689339,22205.619007,22106.949722,22038.255088,22036.959791,22155.903201,22139.367095,22033.126997,21872.792924,22036.713395,22020.462646,22011.647728,22066.708021,21909.085745,22049.722822,21989.017317,22030.711212,21941.526859,21943.255943,21975.807579,22116.219394,22145.466807,22151.861149,22157.830032,22122.841662,22318.410971,22344.916945,22359.556003,22402.089735,22439.322986,22437.430654,22404.087171,22489.825269,22505.910933,22468.78236,22369.769815,22412.446834,22389.962391,22398.127267,22298.326827,22391.134433,22312.403908,22364.850802,22474.238458,22451.698596,22488.974126,22429.786481,22417.973721,22302.186715,22343.230868,22275.06752,22318.096108,22292.774579,22395.797533,22433.483167,22456.223799,22543.837517,22507.923942,22514.574993,22533.289785,22542.279455,22511.261965,22484.263651,22344.893638,22247.36422,22202.026082,22196.691204,22204.105682,22379.540285,22439.550564,22493.853,22489.128497,22425.909157,22333.491155,22296.061491,22385.59711,22441.511231,22562.591954,22564.299389,22598.821118,22632.018414,22698.774715,22632.3721,22570.23657,22636.548489,22689.134678,22662.50446,22645.948359,22690.575285,22800.203287,22736.047199,22811.085881,22818.791891,22791.876131,22704.843096,22700.375431,22697.677401,22668.160144,22610.762589,22713.422359,22753.430682,22815.630803,22837.661561,22866.320407,22892.500529,22986.428254,22982.452369,23019.423261,22973.911054,23011.807112,22989.56645,22966.369364,22968.692216,22957.395957,22908.717848,22934.302899,22942.768686,23008.222125,22996.271229,23086.406259,23091.622793,23136.850784,23147.335204,23161.322912,23127.734585,23130.532577,23181.468319,23263.809437,23316.04395,23347.264176,23444.116113,23371.940241,23404.021096,23409.265958,23394.810149,23370.133412,23412.732459,23448.717701,23470.184633,23537.590581,23572.747438,23536.136881,23523.6214,23568.63351,23539.801516,23586.417275,23612.856503,23582.029837,23611.523521,24263.617164,24315.542707,24315.861578,24396.264704,24498.769284,24385.316737,24382.857508,24297.682752,24268.520395,24276.418238,24364.192695,24384.42437,24364.370065,24390.333143,23181.752955,23372.35635,23312.093968,23297.746155,23254.782883,23192.773819,23358.618189,23408.029887,23445.456968,23482.796535,23475.684133,23514.197493,23430.503732,23485.777292,23372.294049,23474.387606,23438.686896,23307.609462,23406.891571,23500.599801,23584.74474,23724.401052,24066.692626,24118.549076,24087.599615,24126.413516,24048.570662,24006.150081,24035.43225,23991.506066,24052.500897,24074.709217,24118.908216,24194.736848],"IMAB5":[10640.12807,10654.205078,10657.859783,10656.444695,10658.192526,10663.506004,10659.278827,10662.737852,10669.305883,10658.858487,10660.188486,10657.978772,10668.522221,10668.344044,10683.257767,10697.182423,10705.031865,10715.023404,10731.894334,10747.595437,10764.682363,10768.293716,10772.830396,10787.562658,10787.363626,10795.137268,10794.45464,10792.455752,10796.750633,10806.113652,10817.774592,10830.366572,10844.666754,10845.28934,10849.813544,10857.238313,10871.365413,10875.691798,10890.088269,10899.416461,10911.144587,10895.942193,10904.47247,10893.861737,10894.068749,10902.863623,10916.428693,10910.256512,10903.515708,10850.054025,10909.021661,10916.456034,10927.509572,10952.401018,10939.893691,10966.412826,10962.365138,10973.418685,10968.839423,10985.680198,11013.848018,11051.370757,11066.982495,11072.308886,11071.433852,11072.985678,11106.821092,11120.469869,11134.128701,11153.631403,11166.553188,11179.015068,11175.838609,11184.154462,11193.77652,11192.964702,11174.472339,11178.851929,11180.880006,11184.871599,11176.152091,11196.922011,11196.869946,11210.979347,11227.751137,11235.655895,11248.901215,11246.618843,11247.516452,11228.586857,11241.144448,11229.393036,11245.573733,11247.409833,11263.597804,11274.53825,11280.080887,11296.562739,11299.417956,11305.967722,11307.488162,11305.266671,11300.68488,11295.847996,11261.380641,11233.854356,11219.662625,11220.538715,11231.147578,11283.557318,11302.002882,11303.619494,11291.936606,11272.120575,11266.258486,11242.212034,11259.075805,11278.717174,11286.197848,11296.885848,11313.455991,11317.419742,11329.965328,11322.069332,11320.054106,11341.526797,11361.40412,11364.746822,11371.984641,11392.358745,11398.494894,11393.666417,11417.305658,11431.440669,11437.58625,11426.202925,11421.756785,11424.790034,11414.735204,11424.513749,11446.695923,11461.478226,11458.437648,11445.615943,11458.05908,11470.058962,11484.734656,11483.084138,11493.678689,11493.201718,11520.696351,11524.937927,11533.174251,11542.088989,11545.305541,11544.011514,11558.008532,11560.697581,11579.757252,11597.669539,11604.275986,11597.90423,11597.823114,11596.524328,11616.161431,11619.171878,11616.570051,11630.691062,11643.965431,11659.719558,11673.300529,11703.391627,11699.544197,11725.761821,11743.884599,11744.290737,11740.927286,11752.591211,11784.461827,11794.406026,11789.78491,11785.450926,11786.903544,11793.349132,11810.240362,11814.609556,11837.022368,11849.505405,11849.651382,11863.552165,11981.366198,12010.33755,12044.067726,12078.92278,12107.187741,12099.493394,12105.372897,12097.657046,12087.400583,12088.64915,12114.47933,12123.454055,12128.21972,12137.83735,11864.325383,11902.025877,11900.364185,11919.987355,11912.742845,11912.700124,11940.538436,11955.610405,11983.509597,12000.865186,12020.806051,12041.254427,12024.96041,12032.13769,12001.895268,12037.585832,12050.168671,12021.741336,12050.602496,12058.033467,12070.061561,12102.772419,12141.912201,12137.095443,12139.83276,12152.295065,12160.050049,12158.475729,12163.894278,12174.460332,12179.898673,12185.786528,12198.84762,12218.29762],"IMAB5P":[12109.383706,12138.304791,12086.791149,12033.794536,12030.86983,12048.439808,12017.219836,12016.954943,12008.974818,11927.032272,11946.44689,11934.619067,11923.805998,11911.258276,11938.462732,11996.845684,12066.203806,12097.794341,12144.977109,12172.034652,12213.819544,12210.57561,12177.464303,12170.743693,12148.676319,12146.771606,12121.020042,12135.661279,12148.809232,12169.529881,12202.507163,12247.718005,12279.069856,12260.216847,12318.900749,12326.180918,12376.44571,12423.778522,12522.312148,12483.997754,12498.251217,12427.778007,12413.165802,12276.880715,12218.335145,12287.681734,12359.049811,12363.749458,12272.411634,12054.294429,12338.684405,12365.165224,12362.79932,12363.942638,12297.616581,12325.233634,12284.523585,12302.88375,12246.025501,12274.792658,12289.846237,12387.151527,12426.556626,12429.537124,12460.733477,12457.40853,12559.94792,12590.501566,12663.105446,12704.593663,12721.252017,12729.064289,12733.093782,12754.063478,12786.161637,12745.505293,12674.928149,12704.508732,12686.322235,12675.609413,12597.541456,12660.099426,12609.406957,12634.567233,12686.897043,12683.290022,12718.586981,12690.743979,12670.280421,12573.410153,12623.857983,12537.940724,12557.826691,12495.316843,12519.778774,12540.092246,12552.635752,12570.644151,12593.545657,12630.925956,12648.850166,12635.097081,12583.59433,12542.63917,12425.427376,12249.692523,12190.336589,12203.594443,12287.30729,12553.631973,12612.039604,12577.968581,12519.345815,12429.888428,12407.832538,12338.45505,12383.38027,12375.410023,12400.810845,12437.676043,12375.846969,12368.471077,12376.274243,12310.387626,12289.411128,12393.713359,12451.865419,12492.89945,12485.387177,12510.356632,12553.0843,12507.155367,12554.926031,12564.610581,12574.033459,12526.874949,12519.288142,12456.623467,12396.242709,12391.215524,12445.264045,12435.860412,12396.289367,12296.343818,12391.453887,12469.663277,12528.280671,12526.909761,12533.104375,12505.183357,12572.412674,12535.384991,12545.510273,12561.337409,12554.574719,12551.467483,12624.340069,12620.845313,12673.820212,12703.321035,12714.920615,12720.498962,12759.09955,12754.87447,12779.911524,12737.048894,12695.966347,12712.793909,12770.767044,12837.664135,12841.12181,12910.328145,12871.265325,12942.814043,12981.726641,12946.979303,12903.799533,12941.402933,12984.696894,12969.223643,12998.528162,13023.900142,13026.553251,13028.3976,13057.510438,13087.300216,13205.813116,13181.58501,13154.412867,13274.418491,13817.728538,13873.478141,13899.604128,14006.898061,14075.866609,14009.38012,13944.994813,13882.983245,13846.498564,13839.526244,13908.954818,14015.120259,14108.159064,14225.227703,12831.081821,13070.86108,13023.945044,12992.233179,12921.19047,12870.697034,12936.619697,12951.692854,13024.470749,13068.243013,13036.395572,13087.145871,12997.215812,13019.74626,12959.268182,13037.231623,13020.050339,12906.669769,12942.374194,12939.724168,13005.739978,13176.237599,13388.241912,13419.583098,13461.300318,13548.685858,13467.095451,13401.036495,13410.757466,13385.65096,13437.970929,13449.53268,13459.8262,13479.84974],"IHFA":[6122.68,6142.07,6161.98,6177.24,6166.87,6177.08,6182.44,6193.55,6187.52,6178.56,6190.71,6183.09,6184.93,6181.86,6206.11,6228.1,6235.05,6243.32,6276.58,6292.09,6286.46,6259.39,6266.22,6274.69,6257.1,6256.49,6278.28,6298.52,6295.92,6311.85,6294.08,6301.61,6304.8,6317.33,6341.46,6327.86,6346.99,6361.96,6367.49,6342.88,6325.14,6261.94,6286.56,6230.6,6195.15,6175.35,6231.99,6210.85,6142.46,6085.61,6124.63,6136.06,6132.24,6122.31,6071.76,6108.31,6099.45,6122.89,6084.99,6082.13,6084.19,6125.67,6148.83,6149.84,6145.63,6134.95,6202.61,6228.89,6239.2,6256.7,6290.64,6298.92,6294.58,6323.62,6311.01,6294.01,6252.79,6266.0,6261.18,6244.03,6223.3,6251.16,6240.21,6248.59,6300.81,6288.74,6296.82,6281.43,6271.8,6250.01,6265.62,6238.48,6235.42,6221.85,6249.45,6260.83,6247.48,6269.46,6275.99,6274.97,6286.18,6289.98,6288.0,6288.13,6257.57,6221.73,6212.35,6213.97,6198.42,6234.55,6246.11,6271.55,6264.08,6260.55,6271.06,6269.53,6281.17,6276.6,6283.49,6296.7,6309.03,6315.99,6322.27,6319.32,6314.14,6323.21,6324.58,6312.98,6296.55,6318.02,6344.98,6317.37,6335.06,6331.03,6308.72,6286.41,6284.69,6296.84,6300.69,6298.16,6289.61,6291.08,6284.53,6261.44,6303.07,6310.45,6334.75,6352.03,6359.89,6348.94,6358.6,6349.15,6335.79,6347.53,6357.63,6358.08,6361.98,6334.83,6346.6,6350.0,6372.66,6369.56,6398.33,6401.17,6414.13,6408.66,6412.35,6420.34,6455.18,6471.02,6481.09,6499.91,6488.72,6499.72,6501.26,6480.12,6484.76,6494.89,6507.23,6511.29,6546.47,6556.65,6545.57,6542.38,6543.05,6521.28,6536.61,6553.18,6560.97,6579.76,6720.3,6743.21,6740.8,6746.67,6799.52,6750.71,6729.11,6707.22,6696.1,6708.61,6737.63,6737.34,6699.84,6719.26,6459.41,6479.77,6479.18,6473.12,6447.61,6447.16,6459.65,6425.14,6443.46,6483.52,6484.32,6509.84,6510.66,6506.11,6488.6,6486.63,6497.08,6491.03,6501.17,6487.73,6487.6,6495.82,6536.83,6566.93,6572.28,6574.48,6577.31,6558.3,6543.81,6542.25,6549.92,6539.22,6539.22,6539.22],"IBOV":[161125.37,160538.69,161869.76,163663.88,161975.24,162936.48,163370.31,163150.35,161973.05,165145.98,165568.32,164799.98,164849.27,166276.9,171816.67,175589.35,178858.54,178720.68,181919.13,184691.05,183133.75,181363.9,182793.4,185674.43,181708.23,182127.25,182949.78,186241.15,185929.33,189699.12,187766.42,186464.3,186016.31,188534.42,190534.42,188853.49,191490.4,191247.46,191005.02,188786.98,189307.02,183104.87,185366.44,180463.84,179364.82,180915.36,183447.0,183969.35,179284.49,177653.31,179875.44,180409.73,179639.91,180270.62,176219.4,181931.93,182509.14,185424.28,182732.67,181556.76,182514.2,187461.84,187952.91,188052.02,188161.97,188258.91,192201.16,195129.25,197323.87,198000.71,198657.33,197737.61,196818.59,195733.51,196132.06,192888.96,191378.43,190745.02,189578.79,188618.69,184750.42,187317.64,185600.12,186753.82,187690.86,183218.26,184108.29,181908.87,180342.33,177098.29,178365.86,177283.83,176975.82,174278.86,177355.73,177649.86,176209.61,177815.72,176589.03,175744.37,175063.41,173787.49,172197.46,174197.64,170330.63,169019.12,168668.72,169813.15,168619.26,171497.24,171132.66,170415.13,169648.47,168453.93,168277.55,168333.61,170370.38,171258.87,170506.66,171990.2,173295.14,173205.35,172024.12,171688.61,172787.62,174070.27,172447.58,172020.68,170653.45,172742.12,177866.37,175739.08,176641.1,176010.9,173825.27,173714.08,173371.35,173325.65,177547.57,176723.62,174041.95,175334.46,176564.75,173885.34,177158.86,177999.0,178000.24,177894.97,177726.17,175546.36,172513.42,172179.93,167874.64,167491.07,167100.95,166934.2,166783.57,166334.86,167830.27,167927.15,171031.73,171906.72,174576.8,174586.26,175135.41,175664.62,177418.78,179722.48,185205.09,185188.13,185147.15,187366.84,185629.04,188268.59,187206.89,185500.88,186502.64,185547.66,185992.03,185229.17,186595.6,187422.92,185814.09,183965.91,183476.86,182991.13,183827.59,186340.46,187197.46,192114.55,206911.89,205835.29,204302.33,206220.24,209066.9,206887.52,206505.98,204324.26,205430.33,205079.25,208295.98,206495.23,204120.12,205082.56,176608.23,175710.05,171006.1,169186.42,167921.8,165528.92,167563.47,166191.45,168498.45,172236.05,171336.99,172060.43,171324.31,172457.76,169295.41,169816.64,167537.95,166376.43,164796.05,164089.81,166684.61,176799.84,176573.35,178348.24,174631.18,172625.31,170703.08,170284.48,168866.78,167726.17,168112.33,165566.43,165174.38,163550.43],"SMLL":[2305.52,2283.02,2304.16,2341.55,2318.69,2335.05,2344.98,2353.77,2324.6,2347.03,2337.76,2310.61,2307.81,2319.13,2398.67,2452.14,2493.62,2503.54,2558.74,2594.49,2549.75,2539.5,2557.61,2587.29,2520.31,2522.89,2534.88,2560.88,2562.25,2599.63,2553.54,2551.69,2567.29,2600.92,2623.55,2598.73,2637.53,2614.49,2629.73,2587.23,2564.92,2465.66,2503.66,2437.36,2416.61,2421.7,2457.51,2448.46,2352.68,2313.57,2350.3,2351.22,2323.91,2327.7,2263.95,2386.25,2372.08,2421.36,2372.01,2332.07,2341.26,2438.03,2456.36,2441.71,2429.55,2412.38,2484.58,2543.02,2536.46,2538.75,2558.16,2546.8,2502.63,2525.93,2532.48,2490.8,2450.88,2435.16,2391.01,2372.26,2327.0,2361.0,2346.3,2377.53,2427.1,2409.78,2397.32,2343.65,2331.6,2262.71,2294.84,2263.8,2258.63,2216.21,2299.0,2297.42,2275.26,2330.98,2305.0,2291.85,2292.33,2274.58,2262.83,2285.58,2223.17,2202.62,2188.77,2209.99,2178.65,2223.85,2214.89,2198.33,2171.69,2138.29,2121.81,2130.87,2151.3,2161.33,2170.16,2187.47,2214.7,2213.97,2200.03,2197.4,2207.48,2222.68,2189.72,2171.1,2150.97,2195.73,2271.73,2231.12,2247.32,2233.24,2206.03,2186.5,2167.78,2151.45,2190.29,2154.74,2131.79,2173.47,2184.42,2141.7,2182.83,2183.13,2201.53,2194.33,2196.07,2156.55,2135.12,2108.32,2051.31,2045.61,2045.45,2032.0,2032.41,2007.95,2028.39,2015.3,2075.72,2080.97,2134.68,2123.22,2133.39,2123.4,2155.57,2177.8,2246.59,2250.92,2249.59,2269.24,2233.83,2272.3,2241.23,2223.54,2227.05,2234.94,2219.81,2224.74,2264.35,2269.36,2245.06,2231.21,2235.41,2208.52,2225.52,2268.37,2289.2,2350.57,2566.08,2613.01,2637.32,2708.69,2824.09,2731.59,2701.16,2649.2,2652.35,2715.64,2806.6,2769.53,2730.88,2786.0,2036.13,2025.44,1939.92,1890.15,1872.55,1855.89,1924.51,1915.79,1974.13,2017.09,1993.45,2042.7,2012.49,2032.89,2004.13,2020.87,2004.46,1979.98,1979.6,1984.39,2037.19,2175.69,2226.89,2255.41,2200.04,2154.02,2113.41,2101.81,2079.26,2042.06,2043.29,1991.31,1999.05,1994.06],"IDIV":[11485.3,11428.75,11498.03,11559.45,11442.3,11478.79,11522.27,11533.23,11427.34,11602.85,11639.64,11587.35,11587.1,11681.86,12027.22,12311.28,12539.62,12543.73,12753.04,12913.53,12795.8,12697.88,12836.26,13008.99,12759.41,12799.12,12790.07,12981.64,12993.2,13304.51,13141.35,13001.23,12983.58,13145.85,13276.32,13194.89,13400.37,13370.58,13387.18,13253.59,13259.0,12854.77,12981.18,12676.84,12668.38,12758.41,12871.69,12904.42,12661.54,12578.35,12719.39,12752.05,12656.46,12705.85,12435.89,12841.08,12855.78,13052.48,12908.02,12877.47,12950.61,13222.87,13222.07,13215.72,13239.1,13229.94,13459.15,13680.9,13831.17,13894.7,13913.31,13774.29,13751.06,13702.09,13723.55,13508.6,13373.42,13293.88,13155.71,13086.66,12891.02,13066.99,12921.34,12938.33,12953.79,12614.78,12723.57,12580.69,12479.73,12268.56,12375.64,12300.51,12274.9,12104.13,12343.1,12333.15,12222.83,12328.08,12262.77,12232.31,12171.19,12071.71,11985.08,12097.73,11918.18,11834.91,11797.94,11931.13,11929.79,12153.59,12117.78,12032.03,11989.85,11947.16,11990.71,11970.49,12121.11,12186.63,12108.64,12224.57,12330.02,12357.2,12287.68,12249.9,12329.11,12368.88,12260.67,12288.23,12233.57,12391.45,12781.85,12637.04,12693.13,12596.65,12512.95,12477.78,12455.41,12523.45,12747.08,12679.43,12427.9,12496.32,12568.03,12395.29,12610.9,12656.11,12674.58,12584.23,12536.71,12396.04,12203.06,12147.47,11870.52,11851.08,11775.5,11742.47,11715.41,11659.23,11787.89,11754.16,11974.05,12007.51,12208.45,12222.1,12247.69,12292.07,12446.81,12598.63,12977.51,13013.46,12994.74,13164.57,13004.93,13204.65,13105.01,13000.38,13075.85,13041.96,13005.72,12976.67,13018.05,13058.32,12908.9,12798.74,12748.45,12713.8,12788.58,13000.85,13045.66,13344.24,14254.7,14293.16,14221.0,14335.97,14497.32,14339.42,14324.36,14154.43,14220.78,14138.55,14393.88,14331.09,14200.78,14304.82,12364.15,12315.71,11971.03,11812.24,11718.17,11548.96,11693.4,11591.35,11763.76,12050.72,12015.13,12100.47,12003.24,12094.16,11915.28,11922.06,11778.68,11715.66,11605.99,11568.82,11725.04,12438.62,12434.28,12571.76,12292.54,12118.32,11933.6,11877.77,11776.77,11697.14,11738.72,11602.52,11578.25,11525.26],"IFIX":[3775.31,3778.89,3782.93,3788.45,3781.07,3782.55,3789.46,3788.09,3795.86,3797.88,3804.48,3809.3,3813.38,3810.8,3812.31,3820.2,3841.53,3845.91,3840.08,3848.56,3843.02,3860.99,3853.1,3856.94,3848.09,3847.68,3847.06,3843.46,3833.81,3836.62,3832.93,3852.65,3852.34,3854.94,3868.93,3865.04,3867.63,3876.96,3885.14,3911.99,3906.06,3883.13,3890.89,3886.14,3896.62,3879.19,3876.45,3873.59,3865.94,3879.52,3881.27,3875.45,3868.48,3864.05,3861.84,3862.19,3856.45,3860.19,3856.65,3868.61,3861.25,3870.57,3876.65,3885.55,3886.9,3880.25,3890.63,3891.72,3910.83,3903.4,3904.6,3906.18,3914.68,3931.06,3941.62,3939.93,3928.65,3935.55,3924.93,3924.64,3927.12,3929.91,3903.53,3890.75,3913.96,3909.65,3922.13,3868.63,3865.24,3834.34,3868.16,3884.76,3850.19,3816.65,3850.07,3849.95,3855.09,3863.87,3851.02,3853.81,3861.52,3877.52,3860.37,3860.28,3842.46,3848.37,3818.23,3811.81,3777.23,3802.63,3814.03,3833.15,3824.21,3811.18,3799.74,3800.08,3796.44,3792.93,3781.09,3795.4,3806.5,3818.71,3830.59,3826.67,3833.57,3846.78,3835.01,3828.53,3821.06,3831.41,3842.89,3829.87,3831.38,3839.16,3846.24,3847.2,3837.65,3827.72,3814.78,3803.93,3805.03,3798.06,3807.17,3797.33,3806.26,3818.52,3785.52,3784.38,3781.99,3760.11,3771.15,3742.32,3721.88,3715.09,3692.65,3686.33,3654.7,3666.83,3681.89,3647.48,3682.16,3677.98,3700.71,3697.78,3718.47,3740.72,3762.79,3741.8,3753.87,3761.48,3769.71,3761.37,3744.75,3746.97,3748.63,3731.62,3744.89,3742.57,3747.47,3750.27,3761.68,3746.3,3732.49,3723.58,3741.57,3737.17,3740.56,3755.22,3755.86,3771.85,3822.32,3908.78,3955.32,3949.64,3988.54,3951.17,3953.8,3956.29,3939.94,3956.84,3976.17,3975.33,3973.66,3990.57,3763.9,3719.05,3654.09,3632.26,3646.62,3525.27,3558.43,3602.02,3628.2,3590.39,3573.5,3598.12,3566.57,3615.23,3542.78,3542.29,3513.11,3485.06,3440.08,3467.64,3541.11,3578.98,3664.06,3691.1,3615.97,3617.73,3583.26,3591.3,3584.52,3569.49,3544.28,3514.7,3506.56,3507.25],"SPX":[424.2,419.5,419.42,419.5,419.2,419.07,420.55,421.84,420.6,419.67,419.25,419.15,418.0,411.52,411.4,411.44,411.55,412.7,407.0,407.47,406.4,410.65,412.2,407.85,406.29,402.92,406.5,406.3,405.75,404.45,400.25,401.52,405.25,402.7,402.9,397.85,399.6,400.75,399.52,396.75,400.35,404.45,404.4,404.85,397.87,395.4,393.85,393.3,393.95,397.3,394.95,393.15,391.1,387.92,389.45,388.0,387.56,387.3,383.45,375.3,374.57,380.15,381.41,381.97,383.5,383.96,389.85,388.57,384.7,387.65,391.3,394.95,395.85,399.5,398.1,399.33,400.55,403.0,402.14,400.15,401.49,402.5,402.55,401.8,408.5,406.81,407.8,408.9,407.8,420.0,421.4,422.55,417.25,417.65,419.0,419.75,423.1,427.0,426.98,429.2,429.63,430.4,429.96,429.62,431.7,429.47,432.65,431.3,423.78,424.75,424.1,431.5,430.8,427.89,437.0,437.0,433.11,430.45,431.0,429.63,427.03,433.4,435.65,439.2,439.0,437.18,436.28,435.7,433.7,435.08,436.29,434.6,432.0,433.4,433.04,429.12,426.97,430.11,428.86,425.52,425.05,426.86,428.61,421.56,425.37,428.39,435.83,447.55,446.51,443.95,444.35,446.85,450.35,452.44,457.0,458.1,453.89,453.25,450.3,448.0,445.85,444.7,445.0,446.15,450.0,452.05,449.35,444.35,441.8,446.0,447.35,440.5,440.75,437.65,443.15,442.67,441.07,438.8,442.6,443.5,447.0,447.0,449.19,451.15,453.0,453.0,451.53,447.37,452.29,454.7,439.15,439.28,441.15,440.35,439.25,442.45,438.71,444.45,438.55,438.55,437.15,440.5,436.55,430.0,468.54,466.16,467.45,468.0,466.5,469.6,473.89,455.7,459.0,470.25,474.36,478.8,483.8,483.15,485.0,479.0,486.1,481.17,485.72,480.0,472.1,462.13,458.01,460.85,468.2,467.5,474.65,469.7,464.0,468.39,466.2,460.0,459.56,456.64],"GOLD":[24.77,24.5,25.06,25.18,25.01,25.13,25.18,25.72,25.69,26.02,25.79,25.66,26.1,26.65,26.75,27.09,27.45,27.82,27.99,29.16,29.17,26.56,25.5,26.98,26.99,26.41,26.92,27.48,27.21,27.49,26.69,27.35,27.16,27.18,27.49,28.19,27.73,27.52,27.82,28.11,28.7,28.0,27.99,27.78,28.12,27.72,27.94,27.84,27.74,27.76,27.31,27.04,26.4,25.23,24.84,23.96,24.03,24.61,23.91,24.58,24.62,25.28,25.59,25.11,24.9,25.18,25.15,25.15,24.84,24.64,25.2,24.94,24.92,25.19,24.9,24.5,24.41,24.47,24.22,23.84,23.64,23.81,23.3,23.3,24.04,24.06,24.04,24.05,23.99,24.39,24.14,23.89,23.67,23.47,23.68,23.6,23.53,23.55,23.55,23.44,23.52,23.78,23.36,23.32,23.37,23.15,23.27,22.88,21.92,22.27,22.12,22.71,22.87,22.53,22.61,22.45,22.37,22.13,21.52,21.63,21.84,21.56,21.52,21.84,22.26,22.29,22.18,22.0,21.85,21.96,21.83,21.37,21.42,21.37,21.03,21.3,21.2,21.56,21.7,21.36,21.37,21.72,21.38,21.53,21.64,21.36,21.43,21.75,22.63,22.5,22.96,23.31,23.44,23.77,23.47,23.72,23.9,23.53,24.3,24.39,24.69,24.83,24.94,24.58,24.72,24.09,23.98,23.13,23.24,23.68,23.66,22.98,23.3,22.87,23.16,22.95,22.94,22.85,23.12,23.39,23.0,23.1,22.91,22.95,23.06,22.33,22.55,22.28,22.58,22.45,21.42,21.58,21.37,21.54,21.67,21.66,21.42,22.03,21.91,21.66,21.47,21.53,21.02,20.74,22.48,22.51,22.6,22.5,21.89,22.34,23.03,23.37,23.2,23.65,23.4,23.04,22.62,22.74,23.09,23.0,22.7,22.49,22.33,21.76,21.58,21.15,20.89,20.9,20.88,21.27,21.96,22.34,22.24,22.33,22.61,22.07,22.15,21.87],"BTC":[109.68,110.9,116.0,113.0,111.39,111.43,109.78,111.15,114.5,119.0,115.6,115.83,113.58,108.53,108.3,107.07,107.11,105.1,104.52,104.35,98.5,99.6,93.24,91.0,87.0,75.6,83.29,82.62,80.72,79.43,77.7,81.7,78.5,79.49,80.0,76.13,75.26,80.48,78.38,76.46,80.98,81.44,86.92,85.28,81.45,80.84,82.49,82.81,83.95,85.5,87.67,88.55,84.48,82.89,84.5,84.0,82.36,83.47,82.18,78.37,78.95,79.83,79.4,78.2,81.1,80.7,82.4,82.53,83.3,83.38,84.49,84.61,85.12,87.95,85.77,88.87,88.49,87.5,86.48,85.99,85.15,85.49,89.78,90.8,90.68,89.15,88.7,90.21,89.49,89.5,91.7,90.92,86.69,87.16,87.63,87.72,85.89,87.33,85.55,85.56,83.31,83.06,80.82,76.2,74.98,70.11,74.25,72.42,72.3,73.46,72.89,76.52,75.64,74.81,73.99,73.44,74.47,73.42,70.39,69.55,70.29,70.0,68.26,70.3,72.32,72.84,74.2,73.81,72.36,73.09,73.52,72.13,73.98,74.6,74.04,73.62,74.9,76.2,74.69,74.25,73.69,74.55,73.1,73.48,73.5,71.78,72.74,73.61,74.47,74.2,74.29,73.66,73.19,74.09,74.25,74.24,74.7,75.52,80.1,84.93,89.2,91.4,91.47,90.99,93.3,91.26,91.45,88.9,88.3,93.26,91.15,89.44,89.5,88.26,88.4,91.54,87.64,87.82,87.95,93.99,99.88,99.54,97.61,98.6,98.1,98.34,97.31,97.33,99.01,98.56,95.58,96.26,93.99,92.3,91.97,94.16,92.8,94.63,92.72,93.25,93.21,95.25,92.79,91.75,95.03,96.22,98.03,97.49,94.3,95.19,99.02,94.7,94.32,92.5,92.5,92.91,90.39,86.74,84.71,83.48,82.38,82.5,82.15,79.44,79.5,77.02,75.2,73.46,76.63,75.44,66.47,63.32,61.37,61.24,64.45,61.7,60.61,60.65]},"asof":{"CDI":"2026-12-14","IRFM":"2026-12-14","IMAB5":"2026-12-14","IMAB5P":"2026-12-14","IHFA":"2026-12-10","IBOV":"2026-12-14","SMLL":"2026-12-14","IDIV":"2026-12-14","IFIX":"2026-12-14","SPX":"2026-12-14","GOLD":"2026-12-14","BTC":"2026-12-14"},"ipca":{"2026-01":0.33,"2026-02":0.7,"2026-03":0.88,"2026-04":0.67,"2026-05":0.58,"2026-06":0.16,"2026-07":0.07,"2026-08":-0.32,"2026-09":0.82,"2026-10":0.14,"2026-11":0.36}};
var HIST={"years":[2016,2017,2018,2019,2020,2021,2022,2023,2024,2025],"ret":{"CDI":[13.9991,9.9255,6.4214,5.9599,2.7578,4.4236,12.391,13.0394,10.876,14.3242],"IRFM":[23.3713,15.1984,10.7322,12.0302,6.6946,-1.9922,8.8247,16.5091,1.8578,18.2175],"IMAB5":[15.4815,12.5777,9.8655,13.1542,8.0389,4.5655,9.7822,12.1252,6.1616,11.6503],"IMAB5P":[31.0387,12.75,15.4051,30.3689,5.4976,-6.551,3.298,19.2764,-8.6283,14.2007],"IHFA":[15.8704,12.407,7.0921,11.1156,5.5131,2.0359,13.6643,9.3087,5.7641,15.3295],"IBOV":[38.9327,26.8563,15.0326,31.5837,2.9157,-11.9267,4.6862,22.2816,-10.3602,33.9548],"SMLL":[31.7454,49.3485,8.1291,58.1973,-0.654,-16.1973,-15.0598,17.1196,-25.0338,30.7029],"IDIV":[60.4864,25.2758,15.9523,45.1613,-1.0004,-6.4126,12.6498,26.8397,-2.6227,29.9855],"IFIX":[32.3348,19.4062,5.6201,35.9752,-10.2399,-2.2772,2.2226,15.4963,-5.8932,21.148],"SPX":[-9.3556,23.1569,9.7809,35.0633,51.4238,39.7639,-23.3547,14.4933,58.2625,4.0471]},"ptax":{"2015":3.9048,"2016":3.2591,"2017":3.308,"2018":3.8748,"2019":4.0307,"2020":5.1967,"2021":5.5805,"2022":5.2177,"2023":4.8413,"2024":6.1923,"2025":5.5024},"ipca":[6.2881,2.9473,3.7455,4.306,4.5173,10.0611,5.7848,4.6211,4.8313,4.2644]};
var IND={"asof":"14/12/2026","selic":13.75,"ipca12":4.82,"ipca12ref":"nov/26","ptax":5.7686,"ibov":163550.43,"spx":6984.58,"ust10":4.86};
/* ================================================================== */

function pad(n){return String(n).padStart(2,'0')}
var MESES=['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'];
var M3=MESES.map(function(m){return m.slice(0,3)});
var SRC='https://raw.githubusercontent.com/kauabrunetti/TABELA-PERIODICA/main/TABELA-PERIODICA/data/data.json';
var D,lastIdx,last;
function prep(){D=DATA.dates.map(function(s){var p=s.split('-').map(Number);return{y:p[0],m:p[1]-1,d:p[2],dt:new Date(p[0],p[1]-1,p[2])}});lastIdx=D.length-1;last=D[lastIdx];ASSETS=ALL.filter(function(a){return a.fx||!!(DATA.levels&&DATA.levels[a.id])})}
prep();
var FIRST=true;var st={view:'anual',ccy:'BRL',month:last.m,sel:[],span:'10',tab:'rank',amt:10000};
function ret(a,i0,i1){var f=DATA.fx[i1]/DATA.fx[i0];if(a.fx)return st.ccy==='BRL'?f-1:1/f-1;var l=DATA.levels[a.id][i1]/DATA.levels[a.id][i0];if(a.ccy==='USD')return st.ccy==='BRL'?l*f-1:l-1;return st.ccy==='BRL'?l-1:l/f-1}
function hret(a,y){var k=HIST.years.indexOf(y);var f=HIST.ptax[y]/HIST.ptax[y-1];if(a.fx)return st.ccy==='BRL'?f-1:1/f-1;var r=1+HIST.ret[a.id][k]/100;return st.ccy==='BRL'?r-1:r/f-1}
var HFIX={"years": [2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025], "GOLD": [-9.4751, 15.2956, 14.6235, 23.6514, 60.7972, 3.6172, -6.6239, 5.2646, 63.0462, 46.0601], "BTC": [86.8183, 1390.9375, -69.0318, 99.9366, 419.7862, 71.4601, -66.5884, 136.9918, 182.7417, -16.772], "ACWI": [-9.5279, 26.1989, 6.4458, 31.6829, 49.9906, 27.4255, -23.6915, 13.4536, 50.2244, 8.7748]};
function fixHist(){if(!HIST||!HIST.ret)return;['GOLD','BTC','ACWI'].forEach(function(k){if(HIST.ret[k])return;var v=HIST.years.map(function(y){var i=HFIX.years.indexOf(y);return i<0?null:HFIX[k][i]});if(v.every(function(x){return x!=null}))HIST.ret[k]=v})}
fixHist();
function hasHist(a){return a.fx||!!HIST.ret[a.id]}
function tot(a,c){return c.parts.reduce(function(p,q){return p*(1+val(a,q))},1)-1}
function val(a,c){if(c.parts)return Math.pow(1+tot(a,c),1/c.yrs)-1;if(a.mix){var L=mixSet(c),t=0,wt=0;Object.keys(PESO).forEach(function(f){var F=L.filter(function(x){return x.fam===f});if(!F.length)return;F.forEach(function(x){t+=PESO[f]/F.length*val(x,c)});wt+=PESO[f]});return t/wt}if(c.yr)return hret(a,c.yr);return ret(a,c.i0,c.i1)}
function ipca(keys){if(!keys.length||keys.some(function(k){return DATA.ipca[k]==null}))return null;return keys.reduce(function(p,k){return p*(1+DATA.ipca[k]/100)},1)-1}
function idxIn(fn){var r=[];for(var i=1;i<D.length;i++)if(fn(D[i]))r.push(i);return r}
function win(ids){return{i0:ids[0]-1,i1:ids[ids.length-1]}}
function mk(y,m){return y+'-'+pad(m+1)}
function done(y,m){return!(y===last.y&&m===last.m)}
function fmt(v){var p=Math.round(v*1000)/10;if(p===0)p=0;return(p>0?'+':p<0?'':'')+p.toFixed(1).replace('.',',').replace('-','−')+'%'}
function dm(x){return pad(x.d)+'/'+pad(x.m+1)}
function nm(a){return(a.fx&&st.ccy==='USD')?'Real':a.short}
function uniq(a){return a.filter(function(x,i){return a.indexOf(x)===i})}
function obj(o,e){for(var k in e)o[k]=e[k];return o}

function columns(){
 var y=last.y,cols=[],months=uniq(D.slice(1).filter(function(x){return x.y===y}).map(function(x){return x.m}));
 if(st.view==='semanal'){
  var m=st.month,endM=new Date(y,m+1,0),mon=new Date(y,m,1);mon.setDate(mon.getDate()-((mon.getDay()+6)%7));var n=0;
  for(;;mon.setDate(mon.getDate()+7)){
   var wed=new Date(mon);wed.setDate(mon.getDate()+2);if(wed>endM)break;if(wed.getMonth()!==m)continue;
   var a0=new Date(mon),fri=new Date(mon);fri.setDate(mon.getDate()+4);n++;
   var lab=dm({d:a0.getDate(),m:a0.getMonth()})+' a '+dm({d:fri.getDate(),m:fri.getMonth()});
   var ids=idxIn(function(x){return x.dt>=a0&&x.dt<=fri});
   if(!ids.length){cols.push({t:'Semana '+n,s:lab,pending:true});continue}
   var part=fri>last.dt;cols.push(obj({t:'Semana '+n+(part?'*':''),s:lab,partial:part},win(ids)));
  }
  var mids=idxIn(function(x){return x.y===y&&x.m===m});
  cols.push(obj({t:MESES[m]+(done(y,m)?'':'*'),s:done(y,m)?'mês fechado':'até '+dm(last),sum:true,ipca:null},win(mids)));
 }else if(st.view==='mensal'){
  months.forEach(function(m){cols.push(obj({t:M3[m]+(done(y,m)?'':'*'),s:done(y,m)?'':'parcial',ipca:ipca([mk(y,m)])},win(idxIn(function(x){return x.y===y&&x.m===m}))))});
  var cc=curCol({sum:true});if(cc)cols.push(cc);
 }else if(st.view==='acum'){
  var yy=y,closed=months.filter(function(m){return done(y,m)});
  if(!closed.length){yy=y-1;closed=uniq(D.slice(1).filter(function(x){return x.y===yy}).map(function(x){return x.m}))}
  var lm=closed[closed.length-1];
  cols.push(obj({t:'Acumulado '+yy,s:lm===11?'ano completo':'janeiro a '+MESES[lm].toLowerCase(),sum:true,solo:true,ipca:ipca(closed.map(function(m){return mk(yy,m)}))},win(idxIn(function(x){return x.y===yy&&x.m<=lm}))));
 }else{
  var n=+st.span,ys=HIST.years.slice(-n);
  ys.forEach(function(hy){cols.push({t:String(hy),s:'ano fechado',yr:hy,ipca:HIST.ipca[HIST.years.indexOf(hy)]/100})});
  if(n>1){var ip=cols.reduce(function(p,c){return p*(1+c.ipca)},1);cols.push({t:'Média ao ano',s:ys[0]+'–'+ys[n-1],sum:true,acc:true,yrs:n,parts:cols.slice(),ipca:Math.pow(ip,1/n)-1})}
  var cc=curCol();if(cc)cols.push(cc);
 }
 return cols;
}
var tip=$('#tip'),grid=$('#grid'),board=$('.board'),TOUCH=!!(window.matchMedia&&matchMedia('(hover: none)').matches),COLS=[];
function fonte(a,c){if(a.mix)return 'Exemplo didático: 50% renda fixa, 10% multimercado, 20% renda variável Brasil, 15% exterior e 5% alternativos, rebalanceada todo ano. Não é recomendação.';var X={GOLD:'Preço internacional do ouro',BTC:'Preço internacional do bitcoin',ACWI:'Índice MSCI ACWI, com dividendos,'}[a.id],E={GOLD:'GOLD11',BTC:'BITH11',ACWI:'ACWI11'}[a.id];if(!X)return a.what+' · índice '+a.index;if(c.yr||c.acc)return X+' em US$, convertido pela PTAX';return 'Cotação do ETF '+E+' na B3'}
function shown(){return(st.view==='anual'?ASSETS.filter(hasHist):ASSETS).concat([MIX])}
function wlIdx(rows,c){if(c.ipca==null||st.ccy!=='BRL')return -1;var k=0;while(k<rows.length&&rows[k].v>c.ipca)k++;return k}
function render(){
 var cols=columns(),AS=shown(),N=AS.length;COLS=cols;
 grid.style.gridTemplateColumns='60px '+cols.map(function(c){return c.solo?'minmax(200px,260px)':c.acc?'minmax(104px,1.35fr)':(c.sum||c.cur)&&cols.length>8?'minmax(94px,1.2fr)':(cols.length>8?'minmax(84px,1fr)':'minmax(100px,160px)')}).join(' ');
 grid.classList.toggle('dense',cols.length>8);
 grid.classList.toggle('sel',st.sel.length>0);
 var pos='<div class="poscol"><div class="hd">Posição</div>'+AS.map(function(a,k){return '<div class="pos">'+(k+1)+'º'+(k===0?'<small>maior</small>':k===N-1?'<small>menor</small>':'')+'</div>'}).join('')+(st.ccy==='BRL'?'<div class="ref">fora do<br>ranking</div>':'')+'</div>';
 grid.innerHTML=pos+cols.map(function(c,ci){
  if(c.pending)return '<div class="col pend"><div class="hd">'+c.t+'<small>'+c.s+'</small></div>'+AS.map(function(a){return '<div class="cell pend'+(st.sel.indexOf(a.id)>=0?' on s'+(st.sel.indexOf(a.id)+1):'')+'"><b>'+nm(a)+'</b><span>—</span></div>'}).join('')+(st.ccy==='BRL'?'<div class="ref">Inflação (IPCA)<b>—</b></div>':'')+'</div>';
  var rows=AS.map(function(a){return{a:a,v:val(a,c)}}).sort(function(p,q){return q.v-p.v});c.rows=rows;var w=wlIdx(rows,c);
  var cellArr=rows.map(function(r,k){var inner='<b>'+nm(r.a)+'</b><span>'+fmt(r.v)+'</span>';
   var si=st.sel.indexOf(r.a.id);return '<div class="cell'+(r.a.mix?' mix':'')+(nm(r.a).length>15?' l2':'')+(si>=0?' on s'+(si<3?si+1:'x'):'')+'" style="background:'+r.a.bg+';color:'+r.a.ink+'" data-id="'+r.a.id+'" data-c="'+ci+'" data-v="'+r.v+'" data-k="'+(k+1)+'">'+inner+'</div>'});var half=Math.ceil(cellArr.length/2);var cells=cellArr.join('');
  var ref=st.ccy==='BRL'?'<div class="ref">Inflação (IPCA)<b>'+(c.ipca==null?'—':fmt(c.ipca))+'</b></div>':'';
  return '<div class="col'+(c.sum?' sum':'')+(c.cur?' cur':'')+(c.solo?' solo':'')+(c.partial?' part':'')+'"><div class="hd">'+c.t+'<small>'+c.s+'</small>'+(c.partial?'<em class="run">em andamento</em>':'')+'</div>'+cells+ref+(w>=0?'<i class="wl" data-w="'+w+'"></i>':'')+'</div>';
 }).join('');
 $$('.wl').forEach(function(l){var col=l.parentNode,cs=col.querySelectorAll('.cell'),w=+l.dataset.w;var top=w<cs.length?cs[w].offsetTop-4:cs[cs.length-1].offsetTop+cs[cs.length-1].offsetHeight+1;l.style.top=top+'px'});
 $$('.cell').forEach(function(el){
  el.onmouseenter=function(){var a=el.dataset.id==='MIX'?MIX:ASSETS.filter(function(x){return x.id===el.dataset.id})[0],c=cols[+el.dataset.c];var extra='';if(c.acc){extra='<br>Acumulado no período: <span class="v">'+fmt(tot(a,c))+'</span>'}
   tip.innerHTML='<strong>'+((a.fx&&st.ccy==='USD')?'Real frente ao dólar':a.cls)+'</strong><br>'+fonte(a,c)+'<br>'+c.t.replace('*','')+' · '+c.s+'<br>'+(c.acc?'Média ao ano':'Retorno')+' em R$: <span class="v">'+fmt(+el.dataset.v)+'</span>'+extra+'<br>Posição: '+el.dataset.k+'º de '+N+(c.ipca!=null&&st.ccy==='BRL'?'<br>'+(+el.dataset.v>c.ipca?'Ganhou':'Perdeu')+' da inflação ('+fmt(c.ipca)+')':'');
   var r=el.getBoundingClientRect(),b=board.getBoundingClientRect(),x=r.right-b.left+10;if(x+260>b.width)x=r.left-b.left-262;tip.style.left=Math.max(8,x)+'px';tip.style.top=(r.top-b.top-6)+'px';tip.style.opacity=1;SL=SC.scrollLeft};
  el.onmouseleave=function(){if(!TOUCH)tip.style.opacity=0};
  el.onclick=function(){var id=el.dataset.id,ci=el.dataset.c,i=st.sel.indexOf(id);if(i>=0)st.sel.splice(i,1);else{st.sel.push(id)}render();if(TOUCH)setTimeout(function(){var n=grid.querySelector('.cell[data-id="'+id+'"][data-c="'+ci+'"]');if(n&&n.onmouseenter)n.onmouseenter()},60)};
 });
 var titles={semanal:'Semanal · '+MESES[st.month]+' de '+last.y,mensal:last.y+' mês a mês',acum:'Acumulado no ano',anual:(+st.span>1?'Últimos '+st.span+' anos fechados · '+HIST.years[HIST.years.length-st.span]+'–'+HIST.years[HIST.years.length-1]:'Último ano fechado · '+HIST.years[HIST.years.length-1])+' e '+last.y+' em andamento'};
 $('#mm').textContent=st.view==='anual'?'Ver '+last.y+' mês a mês  →':'←  Voltar aos anos';
 $('#clr').hidden=!st.sel.length;
 $('#wlk').style.display=(st.ccy==='BRL'&&st.view!=='semanal')?'':'none';
 $('#note').textContent=st.view==='anual'?'A coluna Média ao ano considera de '+(last.y-10)+' até '+dm(last)+'/'+last.y+'. Passe o mouse em um bloco para ver o acumulado do período.':'';
 $('#ctxT').textContent=titles[st.view];
 var cu=curCol();$('#ctxS').textContent='Em reais · atualizado em '+dm(last)+'/'+last.y+(cu&&cu.ipca!=null?' · '+last.y+' considerado até '+dm(cu.until)+', último mês com IPCA divulgado':'');
 var hints={semanal:'Semanas de segunda a sexta, cortadas na virada do mês. A última coluna mostra o mês.',mensal:'Uma coluna por mês e o ano acumulado na última. * período em andamento.',acum:'Ranking do ano considerando só meses fechados.',anual:'Uma coluna por ano. * ano em andamento.'};

 if(FIRST&&st.tab==='rank'){FIRST=false;var sc0=$('.scroll');requestAnimationFrame(function(){if(sc0.scrollWidth>sc0.clientWidth+20)sc0.scrollLeft=sc0.scrollWidth})}
 legend();segs();tabs();if(st.tab==='cmp')compare();if(st.tab==='edu'){lessons();horizon()}if(st.tab==='info')info();
}
function legend(){
 $('#legend').innerHTML=Object.keys(FAMILIES).map(function(k){return '<div class="lg"><b>'+FAMILIES[k].name+'</b>'+ASSETS.filter(function(a){return a.fam===k}).map(function(a){return '<span><i style="background:'+a.bg+'"></i>'+a.short+'</span>'}).join('')+'</div>'}).join('')+'<div class="lg"><span><i style="background:#fff;box-shadow:inset 0 0 0 2px #1F294E"></i>Carteira diversificada: exemplo didático (50% renda fixa, 10% multimercado, 20% renda variável Brasil, 15% exterior, 5% alternativos)</span></div>';
}
function months(){
 var avail=uniq(D.slice(1).filter(function(x){return x.y===last.y}).map(function(x){return x.m}));
 $('#months').innerHTML=M3.map(function(m,i){return '<button data-m="'+i+'" aria-pressed="'+(st.month===i)+'"'+(avail.indexOf(i)>=0?'':' disabled')+'>'+m+'</button>'}).join('');
 $$('#months button').forEach(function(b){b.onclick=function(){st.month=+b.dataset.m;months();render()}});
}
$$('#view button').forEach(function(b){b.onclick=function(){st.view=b.dataset.v;$$('#view button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});$('#monthCtl').hidden=st.view!=='semanal';$('#yearCtl').hidden=true;render()}});
function spans(){var y=last.y,L=[['10','10 anos · '+(y-10)+'–'+y],['5','5 anos · '+(y-5)+'–'+y]];
 $('#spans').innerHTML=L.map(function(o){return '<button data-s="'+o[0]+'" aria-pressed="'+(st.span===o[0])+'">'+o[1]+'</button>'}).join('');
 $$('#spans button').forEach(function(b){b.onclick=function(){st.span=b.dataset.s;spans();render()}})}
var PESO={rf:.5,fd:.1,rv:.2,in:.15,al:.05};
var MIX={id:'MIX',short:'Carteira diversificada',cls:'Carteira diversificada (exemplo didático)',mix:true,fam:'mx',bg:'#FFFFFF',ink:'#1F294E',what:'Exemplo didático'};
function mixSet(c){return c&&c.yr?ASSETS.filter(hasHist):ASSETS}
function lastIpcaM(y){var ms=uniq(D.slice(1).filter(function(x){return x.y===y}).map(function(x){return x.m})).filter(function(m){return done(y,m)&&DATA.ipca[mk(y,m)]!=null});return ms.length?ms[ms.length-1]:-1}
function curCol(extra){var y=last.y,lm=lastIpcaM(y),ids=idxIn(function(x){return x.y===y&&(lm<0||x.m<=lm)});if(!ids.length)return null;var w=win(ids),dl=D[w.i1];
 var ms=[];for(var m=0;m<=lm;m++)ms.push(mk(y,m));
 return obj(obj({t:String(y),s:lm<0?'até '+dm(dl):(lm===0?'janeiro':'jan a '+M3[lm].toLowerCase()),cur:true,ipca:lm<0?null:ipca(ms),until:dl},w),extra||{})}
function darker(h,f){var n=parseInt(h.slice(1),16),r=n>>16,g=n>>8&255,b=n&255;f=f||.42;return 'rgb('+Math.round(r*(1-f))+','+Math.round(g*(1-f))+','+Math.round(b*(1-f))+')'}
function brl(v){return 'R$ '+Math.round(v).toLocaleString('pt-BR')}
function yrRets(a,ys){return ys.map(function(y){return val(a,{yr:y})})}
function lessons(){
 var ys=HIST.years.slice(-10),AS=ASSETS.filter(hasHist);if(ys.length<10){$('#lessons').innerHTML='';return}
 var champ=ys.map(function(y){return AS.slice().sort(function(p,q){return hret(q,y)-hret(p,y)})[0]});
 var dist=uniq(champ.map(function(a){return a.id})).length,rep=0;for(var i=1;i<champ.length;i++)if(champ[i].id===champ[i-1].id)rep++;
 var pos=ys.map(function(y){var v=val(MIX,{yr:y});return AS.filter(function(a){return hret(a,y)>v}).length+1}),N=AS.length+1;
 var beat=ys.filter(function(y,k){return val(MIX,{yr:y})>HIST.ipca[HIST.years.indexOf(y)]/100}).length;
 var ib=ASSETS.filter(function(a){return a.id==='IBOV'})[0],r=yrRets(ib,ys),l1=r.filter(function(v){return v<0}).length,l5=0,w5=0;
 for(var s=0;s+5<=r.length;s++){w5++;if(r.slice(s,s+5).reduce(function(p,v){return p*(1+v)},1)<1)l5++}
 var L=[['Ninguém fica sempre no topo','Nos últimos 10 anos, '+dist+' investimentos diferentes ficaram em 1º lugar'+(rep===0?', e nenhum repetiu o posto no ano seguinte.':', e o campeão repetiu o posto no ano seguinte só '+rep+(rep>1?' vezes.':' vez.'))],
  ['Diversificar suaviza o caminho','A carteira diversificada (exemplo) ficou sempre entre a '+Math.min.apply(null,pos)+'ª e a '+Math.max.apply(null,pos)+'ª posição de '+N+' e ganhou da inflação em '+beat+' dos 10 anos.'],
  ['O prazo faz diferença','A Bolsa Brasil teve perda em '+l1+' dos 10 anos, mas em '+(l5===0?'nenhuma':'só '+l5)+' das '+w5+' janelas de 5 anos.']];
 $('#lessons').innerHTML='<p class="lt">O que os últimos 10 anos ensinam</p><div class="lgrid">'+L.map(function(x,k){return '<div class="lc"><span class="ln">'+(k+1)+'</span><b>'+x[0]+'</b><p>'+x[1]+'</p></div>'}).join('')+'</div>';
}
function horizon(){
 var ys=HIST.years.slice(-10);if(ys.length<10){$('#hz').innerHTML='';return}
 var ip=ys.map(function(y){return HIST.ipca[HIST.years.indexOf(y)]/100}),H=[1,3,5,10],AS=ASSETS.filter(hasHist).concat([MIX]);
 function cnt(a,h){var r=yrRets(a,ys),ok=0,n=0;for(var s=0;s+h<=10;s++){n++;var g=r.slice(s,s+h).reduce(function(p,v){return p*(1+v)},1),i=ip.slice(s,s+h).reduce(function(p,v){return p*(1+v)},1);if(g>i)ok++}return[ok,n]}
 function col(t){var a=[244,199,192],b=[143,209,169],c=a.map(function(x,i){return Math.round(x+(b[i]-x)*t)});return 'rgb('+c+')'}
 $('#hz').innerHTML='<h4>Quanto o prazo importa</h4><p class="hs">Em quantos períodos cada investimento ganhou da inflação, conforme o tempo que o dinheiro ficou aplicado ('+ys[0]+' a '+ys[9]+', anos fechados).</p><div class="hzw"><table><thead><tr><th></th>'+H.map(function(h){return '<th>'+h+(h>1?' anos':' ano')+'</th>'}).join('')+'</tr></thead><tbody>'+AS.map(function(a){return '<tr'+(a.mix?' class="mx"':'')+'><td><i style="background:'+a.bg+(a.mix?';box-shadow:inset 0 0 0 2px #1F294E':'')+'"></i>'+a.short+(a.mix?' (exemplo)':'')+'</td>'+H.map(function(h){var c=cnt(a,h);return '<td style="background:'+col(c[0]/c[1])+'">'+(h===10?(c[0]?'Sim':'Não'):c[0]+' de '+c[1])+'</td>'}).join('')+'</tr>'}).join('')+'</tbody></table></div>';
}
function compare(){
 var box=$('#cmp');chips();var ids=st.sel.length?st.sel:['CDI','IBOV','MIX'],A0=st.amt||10000;
 var ys=HIST.years.slice(-(+st.span)),y0=ys[0],AS=ids.map(function(id){return id==='MIX'?MIX:ASSETS.filter(function(a){return a.id===id})[0]}).filter(Boolean);
 var ip=ys.map(function(y){return HIST.ipca[HIST.years.indexOf(y)]/100});
 var series=AS.map(function(a){var r=yrRets(a,ys),v=[A0];r.forEach(function(x){v.push(v[v.length-1]*(1+x))});return{a:a,r:r,v:v}});
 var iv=[A0];ip.forEach(function(x){iv.push(iv[iv.length-1]*(1+x))});
 var cards=series.map(function(s){var n=ys.length,tot=s.v[n]/A0-1,best=Math.max.apply(null,s.r),worst=Math.min.apply(null,s.r),neg=s.r.filter(function(x){return x<0}).length,bi=s.r.filter(function(x,k){return x>ip[k]}).length,c=s.a.mix?'#1F294E':darker(s.a.bg);
  return '<div class="cc" style="border-top-color:'+c+'"><b>'+s.a.short+(s.a.mix?' (exemplo)':'')+'</b><strong style="color:'+c+'">'+brl(s.v[n])+'</strong><small>'+brl(A0)+' investidos no início de '+y0+'</small><ul><li>Acumulado: <em>'+fmt(tot)+'</em></li>'+(n>1?'<li>Média ao ano: <em>'+fmt(Math.pow(1+tot,1/n)-1)+'</em></li><li>Melhor ano: <em>'+fmt(best)+'</em> · pior: <em>'+fmt(worst)+'</em></li><li>Anos com perda: <em>'+neg+' de '+n+'</em></li>':'')+'<li>Ganhou da inflação: <em>'+bi+' de '+n+(n>1?' anos':' ano')+'</em></li></ul></div>'}).join('');
 var W=800,Hh=280,pl=78,pr=16,pt=14,pb=30,all=[].concat.apply(iv,series.map(function(s){return s.v})),mx=Math.max.apply(null,all),mn=Math.min.apply(null,all);mx*=1.05;mn=Math.min(mn*.95,A0);
 var X=function(i){return pl+(W-pl-pr)*i/ys.length},Y=function(v){return pt+(Hh-pt-pb)*(1-(v-mn)/(mx-mn))};
 var grid='';for(var g=0;g<=4;g++){var v=mn+(mx-mn)*g/4;grid+='<line x1="'+pl+'" x2="'+(W-pr)+'" y1="'+Y(v)+'" y2="'+Y(v)+'" stroke="#E8EAEE"/><text x="'+(pl-8)+'" y="'+(Y(v)+4)+'" text-anchor="end">'+brl(v)+'</text>'}
 var xl=['início '+y0].concat(ys.map(String)).map(function(t,i){return(ys.length>6&&i%2&&i!==ys.length)?'':'<text x="'+X(i)+'" y="'+(Hh-8)+'" text-anchor="middle">'+t+'</text>'}).join('');
 var line=function(v,c,d){return '<polyline fill="none" stroke="'+c+'" stroke-width="'+(d?2:2.6)+'"'+(d?' stroke-dasharray="5 5"':'')+' stroke-linejoin="round" points="'+v.map(function(x,i){return X(i)+','+Y(x)}).join(' ')+'"/>'};
 var svg='<svg viewBox="0 0 '+W+' '+Hh+'" role="img" aria-label="Evolução do valor investido">'+grid+xl+line(iv,'#C8473B',true)+series.map(function(s){return line(s.v,s.a.mix?'#1F294E':darker(s.a.bg))}).join('')+'</svg>';
 var leg='<div class="cl">'+series.map(function(s){return '<span><i style="background:'+(s.a.mix?'#1F294E':darker(s.a.bg))+'"></i>'+s.a.short+'</span>'}).join('')+'<span><i class="ipl"></i>Inflação (IPCA)</span></div>';
 box.innerHTML=(st.sel.length?'':'<p class="hs">Exemplo inicial. Escolha acima os investimentos que quer comparar (quantos quiser).</p>')+'<div class="cards">'+cards+'</div><p class="ct">Quanto '+brl(A0)+' viraram, ano a ano · '+(ys.length>1?ys[0]+'–'+ys[ys.length-1]:ys[0])+' (anos fechados)</p>'+svg+leg+'<p class="hs">Aplicação única, sem aportes ou retiradas. Valores brutos, sem descontar impostos e taxas.</p>';
}
var INFO={
 CDI:['Acompanha a taxa de juros do dia a dia (CDI), muito próxima da Selic. Exemplos: CDB, LCI/LCA, Tesouro Selic.','Reserva de emergência e parte estável da carteira; rende mais quando os juros estão altos.','Rende menos quando os juros caem e pode perder da inflação em anos de juro baixo.'],
 IRFM:['Títulos com a taxa definida no dia da compra. Exemplo: Tesouro Prefixado.','Ganha mais quando os juros caem depois da compra.','Antes do vencimento o preço oscila: perde valor quando os juros sobem.'],
 IMAB5:['Títulos que pagam inflação mais juros, com vencimento de até 5 anos. Exemplo: Tesouro IPCA+ curto.','Protege o poder de compra com oscilação moderada.','Pode oscilar no curto prazo, mas bem menos que os títulos longos.'],
 IMAB5P:['Títulos que pagam inflação mais juros, com vencimento acima de 5 anos. Exemplo: Tesouro IPCA+ longo.','Proteção de longo prazo contra a inflação; ganha muito quando os juros longos caem.','Oscila bastante antes do vencimento e tem anos de perda quando os juros sobem.'],
 IHFA:['Média dos fundos multimercado, que combinam juros, câmbio, ações e outros mercados.','Diversificação com gestão profissional que muda a estratégia conforme o cenário.','O resultado varia muito de um fundo para outro e há cobrança de taxas.'],
 IBOV:['Ações das empresas mais negociadas da bolsa brasileira.','Crescimento no longo prazo: é ser sócio das maiores empresas do país.','Oscila muito no curto prazo; anos negativos são comuns e exigem paciência.'],
 SMLL:['Ações de empresas menores da bolsa brasileira.','Maior potencial de crescimento que as grandes empresas.','É mais volátil que a Bolsa Brasil e sofre mais com juros altos.'],
 IDIV:['Ações das empresas que mais distribuem lucros (dividendos).','Renda recorrente com empresas mais maduras.','Continua sendo renda variável: o preço das ações pode cair.'],
 IFIX:['Fundos imobiliários: lajes, shoppings, galpões e títulos ligados a imóveis.','Renda mensal ligada a aluguéis e créditos imobiliários.','As cotas oscilam e costumam cair quando os juros sobem.'],
 SPX:['As 500 maiores empresas dos Estados Unidos, em reais (ETF IVVB11).','Diversificação internacional e exposição a uma moeda forte.','Oscila com a bolsa americana e com o dólar.'],
 ACWI:['Ações de grandes e médias empresas de países do mundo inteiro, em reais (ETF ACWI11, índice MSCI ACWI).','Diversificação global ampla em um único investimento.','Oscila com as bolsas do mundo e com o dólar.'],
 USD:['Variação do dólar frente ao real (PTAX).','Proteção em momentos de crise no Brasil.','Sozinho não rende juros e pode cair por vários anos seguidos.'],
 GOLD:['Preço do ouro, em reais.','Reserva de valor e proteção em crises globais.','Não paga renda e oscila com o dólar e o mercado internacional.'],
 BTC:['Preço do bitcoin, em reais.','Exposição a criptoativos, em parcela pequena da carteira.','Volatilidade extrema: já teve quedas de mais de 60% em um ano.'],
 MIX:['Exemplo didático com 50% em renda fixa, 10% em multimercado, 20% em renda variável no Brasil, 15% no exterior e 5% em alternativos (dólar, ouro e bitcoin), dividindo cada parte igualmente e rebalanceando todo início de ano.','Mostra o efeito da diversificação: raramente é a melhor, mas também quase nunca a pior, e o caminho é bem mais estável.','Não é uma recomendação de investimento. A alocação ideal depende do perfil, do prazo e dos objetivos de cada pessoa.']};
function stats(a){var ys=HIST.years.slice(-10),r=yrRets(a,ys),tot=r.reduce(function(p,v){return p*(1+v)},1)-1;return{avg:Math.pow(1+tot,1/r.length)-1,best:Math.max.apply(null,r),worst:Math.min.apply(null,r),neg:r.filter(function(v){return v<0}).length,n:r.length,beat:r.filter(function(v,k){return v>HIST.ipca[HIST.years.indexOf(ys[k])]/100}).length}}
function info(){
 var AS=ASSETS.filter(hasHist).concat([MIX]);
 $('#info').innerHTML='<p class="hs">O que é cada investimento da tabela, para que ele serve em uma carteira e o que pede atenção. Números dos últimos 10 anos fechados ('+HIST.years[HIST.years.length-10]+' a '+HIST.years[HIST.years.length-1]+'), em reais.</p><div class="igrid">'+AS.map(function(a){var t=INFO[a.id]||['','',''],s=stats(a),c=a.mix?'#1F294E':darker(a.bg);
  return '<div class="ic2" style="border-top-color:'+(a.mix?'#1F294E':a.bg)+'"><b>'+a.short+(a.mix?' (exemplo)':'')+'</b><small>'+(a.mix?'Exemplo didático':a.index)+'</small><p>'+t[0]+'</p><dl><dt>Na carteira</dt><dd>'+t[1]+'</dd><dt>Atenção</dt><dd>'+t[2]+'</dd></dl><div class="nums"><span><em style="color:'+c+'">'+fmt(s.avg)+'</em>média ao ano</span><span><em>'+fmt(s.best)+'</em>melhor ano</span><span><em>'+fmt(s.worst)+'</em>pior ano</span><span><em>'+s.neg+' de '+s.n+'</em>anos com perda</span></div></div>'}).join('')+'</div>';
}
function chips(){
 var AS=ASSETS.filter(hasHist).concat([MIX]);
 $('#cchips').innerHTML=AS.map(function(a){var on=st.sel.indexOf(a.id)>=0;return '<button data-id="'+a.id+'" aria-pressed="'+on+'"><i style="background:'+(a.mix?'#fff':a.bg)+(a.mix?';box-shadow:inset 0 0 0 2px #1F294E':'')+'"></i>'+a.short+'</button>'}).join('');
 $$('#cchips button').forEach(function(b){b.onclick=function(){var id=b.dataset.id,i=st.sel.indexOf(id);if(i>=0)st.sel.splice(i,1);else st.sel.push(id);render()}});
}
function tabs(){$$('#tabs button').forEach(function(b){b.setAttribute('aria-selected',b.dataset.t===st.tab);b.onclick=function(){st.tab=b.dataset.t;FIRST=true;tabs();render()}});['rank','cmp','edu','info'].forEach(function(k){$('#p-'+k).hidden=st.tab!==k})}

function segs(){var e=$('#seg'),show=st.tab==='rank'||st.tab==='cmp';e.hidden=!show;$('#dl').hidden=st.tab!=='rank';var L=[['1','1 ano'],['3','3 anos'],['5','5 anos'],['10','10 anos']];if(st.tab==='rank')L.push(['m',last.y+' mês a mês']);var cur=st.view==='mensal'?'m':st.span;if(st.tab==='cmp'&&cur==='m')cur=st.span;e.innerHTML='<span>Período</span>'+L.map(function(o){return '<button data-s="'+o[0]+'" aria-pressed="'+(cur===o[0])+'">'+o[1]+'</button>'}).join('');$$('#seg button').forEach(function(b){b.onclick=function(){if(b.dataset.s==='m')st.view='mensal';else{st.view='anual';st.span=b.dataset.s}FIRST=true;render()}})}
$('#amt').oninput=function(){var v=+this.value.replace(/\D/g,'');st.amt=v>0?v:10000;compare()};
$('#amt').onblur=function(){this.value=(st.amt||10000).toLocaleString('pt-BR')};
$('#clr').onclick=function(){st.sel=[];render()};
board.addEventListener('click',function(e){if(!e.target.closest('.cell'))tip.style.opacity=0});
var SC=$('.scroll'),SL=0;SC.addEventListener('scroll',function(){if(Math.abs(SC.scrollLeft-SL)>8)tip.style.opacity=0},{passive:true});
var LOGO='https://k3invest.com.br/wp-content/uploads/2026/04/LOGO-NOVA-K3-2026-BRANCO-DOURADO.png';
function rr(g,x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
function imagem(){
 var cs=getComputedStyle($('.k3')),HF=cs.getPropertyValue('--head').trim(),BF=cs.getPropertyValue('--body').trim(),AS=shown(),N=AS.length,cols=COLS;
 var S=2,P=40,PW=64,CW=116,SW=128,G=6,HH=48,CH=46,RH=40,TOP=150;
 var W=P*2+PW+cols.reduce(function(t,c){return t+((c.sum||c.cur)?SW:CW)+G},0)+8,LG=70,H=TOP+HH+N*(CH+G)+RH+LG+70;
 var cv=document.createElement('canvas');cv.width=W*S;cv.height=H*S;var g=cv.getContext('2d');g.scale(S,S);
 g.fillStyle='#fff';g.fillRect(0,0,W,H);g.fillStyle='#1F294E';g.fillRect(0,0,W,110);
 function draw(logo){
  if(logo){var lh=34,lw=logo.naturalWidth*lh/logo.naturalHeight;g.drawImage(logo,W-P-lw,38,lw,lh)}else{g.fillStyle='#fff';g.font='600 26px '+HF;g.textAlign='right';g.fillText('K3 Invest',W-P,64)}
  g.textAlign='left';g.fillStyle='#fff';g.font='500 30px '+HF;g.fillText('Tabela periódica de investimentos',P,58);
  g.fillStyle='#CFAF74';g.font='600 14px '+HF;g.fillText(($('#ctxT').textContent||'').toUpperCase(),P,86);
  g.fillStyle='#9DA5B5';g.font='14px '+BF;g.fillText('Em reais · atualizado em '+dm(last)+'/'+last.y+' · do maior para o menor retorno em cada período',P,135);
  var x=P,y0=TOP;
  g.font='600 12px '+HF;g.fillStyle='#9DA5B5';g.textAlign='center';g.fillText('POSIÇÃO',x+PW/2,y0+28);
  for(var k=0;k<N;k++){var cy=y0+HH+k*(CH+G)+CH/2;g.fillStyle='#212C40';g.font='600 17px '+HF;g.fillText((k+1)+'º',x+PW/2,cy+4);if(k===0||k===N-1){g.fillStyle='#9DA5B5';g.font='600 9px '+HF;g.fillText(k===0?'MAIOR':'MENOR',x+PW/2,cy+17)}}
  g.fillStyle='#9DA5B5';g.font='11px '+BF;g.fillText('fora do',x+PW/2,y0+HH+N*(CH+G)+16);g.fillText('ranking',x+PW/2,y0+HH+N*(CH+G)+30);
  x+=PW+G;
  cols.forEach(function(c){var w=(c.sum||c.cur)?SW:CW;
   if(c.sum||c.cur){g.strokeStyle='#E8EAEE';g.lineWidth=1;g.beginPath();g.moveTo(x-4,y0+4);g.lineTo(x-4,y0+HH+N*(CH+G)+RH);g.stroke();x+=4}
   if(c.acc){g.fillStyle='#1F294E';rr(g,x+4,y0+4,w-8,HH-8,20);g.fill();g.fillStyle='#fff'}else g.fillStyle='#212C40';
   g.font='600 15px '+HF;g.fillText(c.t,x+w/2,y0+22);g.fillStyle=c.acc?'#CFAF74':'#9DA5B5';g.font='11px '+BF;g.fillText(c.s,x+w/2,y0+37);
   var rows=c.rows||[];rows.forEach(function(r,k){var cy=y0+HH+k*(CH+G),on=st.sel.indexOf(r.a.id);g.globalAlpha=(st.sel.length&&on<0)?.18:1;g.fillStyle=r.a.bg;rr(g,x,cy,w,CH,8);g.fill();if(r.a.mix){g.lineWidth=2;g.strokeStyle='#1F294E';rr(g,x+1,cy+1,w-2,CH-2,7);g.stroke()}
    if(on>=0){g.lineWidth=2;g.strokeStyle=['#1F294E','#B8862F','#7A8296'][on];rr(g,x,cy,w,CH,8);g.stroke()}
    g.fillStyle=r.a.ink;g.font='600 13px '+HF;var nm1=r.a.short,two=g.measureText(nm1).width>w-10;if(two){g.font='600 11.5px '+HF;var sp=nm1.lastIndexOf(' ');g.fillText(nm1.slice(0,sp),x+w/2,cy+14);g.fillText(nm1.slice(sp+1),x+w/2,cy+27)}else g.fillText(nm1,x+w/2,cy+20);g.font='12.5px '+BF;g.fillText((c.acc?fmt(r.v)+' a.a.':fmt(r.v)),x+w/2,two?cy+41:cy+36);g.globalAlpha=1});
   if(c.ipca!=null){var wl=0;while(wl<rows.length&&rows[wl].v>c.ipca)wl++;var ly=y0+HH+wl*(CH+G)-G/2;g.fillStyle='#C8473B';g.fillRect(x-3,ly-1.5,w+6,3)}
   var ry=y0+HH+N*(CH+G);g.fillStyle='#9DA5B5';g.font='11px '+BF;g.fillText('Inflação (IPCA)',x+w/2,ry+16);g.fillStyle='#212C40';g.font='700 13px '+BF;g.fillText(c.ipca==null?'—':fmt(c.ipca),x+w/2,ry+32);
   x+=w+G});
  var ly2=y0+HH+N*(CH+G)+RH+30,lx=P;g.textAlign='left';
  Object.keys(FAMILIES).forEach(function(f){g.font='600 12px '+HF;var t=FAMILIES[f].name.toUpperCase(),bw=g.measureText(t).width+12;g.font='13px '+BF;ASSETS.filter(function(a){return a.fam===f}).forEach(function(a){bw+=30+g.measureText(a.short).width});if(lx>P&&lx+bw>W-P){lx=P;ly2+=24}
   g.fillStyle='#212C40';g.font='600 12px '+HF;g.fillText(t,lx,ly2);lx+=g.measureText(t).width+12;
   ASSETS.filter(function(a){return a.fam===f}).forEach(function(a){g.fillStyle=a.bg;rr(g,lx,ly2-10,11,11,3);g.fill();g.fillStyle='#666';g.font='13px '+BF;g.fillText(a.short,lx+16,ly2);lx+=16+g.measureText(a.short).width+14});lx+=14});
  g.fillStyle='#9DA5B5';g.font='12px '+BF;g.fillText('Linha vermelha: inflação (IPCA) do período. Fontes: Banco Central, ANBIMA, B3 e Tesouro dos EUA. Retornos brutos, em reais. Rentabilidade passada não representa garantia de rentabilidade futura.',P,H-34);
  g.textAlign='right';g.fillStyle='#1F294E';g.font='600 12px '+HF;g.fillText('k3invest.com.br',W-P,H-34);
  var nome='tabela-periodica-k3-'+last.y+'-'+pad(last.m+1)+'-'+pad(last.d)+'.png';
  cv.toBlob(function(b){$('#dl').disabled=false;if(!b)return;var f;try{f=new File([b],nome,{type:'image/png'})}catch(e){}
   if(TOUCH&&f&&navigator.canShare&&navigator.canShare({files:[f]})){navigator.share({files:[f],title:'Tabela periódica de investimentos · K3 Invest'}).catch(function(){});return}
   var u=URL.createObjectURL(b),lk=document.createElement('a');lk.href=u;lk.download=nome;document.body.appendChild(lk);lk.click();setTimeout(function(){URL.revokeObjectURL(u);lk.remove()},2000)},'image/png');
 }
 $('#dl').disabled=true;
 var go=function(){var im=new Image();im.crossOrigin='anonymous';im.onload=function(){try{draw(im)}catch(e){draw(null)}};im.onerror=function(){draw(null)};im.src=LOGO};
 (document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(go,go);
}
$('#dl').onclick=imagem;
$('#mm').onclick=function(){st.view=st.view==='anual'?'mensal':'anual';render()};
function nf(v,d){return v.toLocaleString('pt-BR',{minimumFractionDigits:d,maximumFractionDigits:d})}
function drawInd(){$('#ind').innerHTML=[['Selic',nf(IND.selic,2)+'%','meta ao ano'],['Inflação 12 meses',nf(IND.ipca12,2)+'%','IPCA até '+IND.ipca12ref],['CDI no ano',fmt(DATA.levels.CDI[lastIdx]/DATA.levels.CDI[0]-1),'até '+dm(last)],['Dólar','R$ '+nf(IND.ptax,2),'PTAX venda']].map(function(x){return '<div><small>'+x[0]+'</small><b>'+x[1]+'</b><i>'+x[2]+'</i></div>'}).join('');;
$('#indnote').textContent='Indicadores de '+IND.asof+' · Banco Central, B3 e Tesouro dos EUA.';}
drawInd();
$$('#ccy button').forEach(function(b){b.onclick=function(){st.ccy=b.dataset.c;$$('#ccy button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});render()}});
months();spans();render();
try{fetch(SRC+'?v='+Math.floor(Date.now()/9e5),{cache:'no-store'}).then(function(r){return r.ok?r.json():null}).then(function(j){
 if(!j||!j.DATA||!j.DATA.dates||!j.DATA.dates.length)return;
 var nl=j.DATA.dates[j.DATA.dates.length-1],ol=DATA.dates[DATA.dates.length-1];
 if(nl<ol)return;
 var keepMonth=st.month===last.m;
 DATA=j.DATA;if(j.HIST)HIST=j.HIST;fixHist();if(j.IND)IND=j.IND;prep();
 if(keepMonth||st.month>last.m)st.month=last.m;
 drawInd();months();spans();render();
}).catch(function(){})}catch(e){}
})();
