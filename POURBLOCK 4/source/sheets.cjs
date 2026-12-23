const fs=require('fs'),vm=require('vm');
process.chdir(__dirname+'/../site');
const code=['data','copy','cad','editorial','motion','stories','photos','app'].map(k=>fs.readFileSync('js/'+k+'.js','utf8')).join('\n').split("window.addEventListener('hashchange'")[0];
const context=vm.createContext({window:{},document:{addEventListener(){}},matchMedia:()=>({matches:true})});
vm.runInContext(code,context);
fs.mkdirSync('technical/sheets',{recursive:true});
let rows='';
const products=vm.runInContext('P',context);
for(let [i,p] of vm.runInContext('modelOrder',context).map(i=>[i,products[i]]))for(let [s,w] of p.sizes.entries()){
 const key=p.sku+'-'+w+'cm';
 let row='<tr><th>'+vm.runInContext('en=true;title('+i+')',context)+'<br><small>'+key+'</small></th>';
 for(let f=0;f<4;f++){
  row+='<td data-label="FIN-0'+(f+1)+'">';
  for(let lang of ['tr','en']){
   let name=lang+'-'+key+'-FIN-0'+(f+1)+'.html';
   let content=vm.runInContext("en="+(lang==='en')+";Object.assign(cfg["+i+"],{f:"+f+",s:"+s+"});sheet("+i+")",context);
   content=content
    .replace(/src="(media\/studio\/[^"]+)"/g,'src="../../$1" width="1536" height="864"')
    .replace(/src="(media\/finishes\/[^"]+)"/g,'src="../../$1" width="1200" height="800"');
   fs.writeFileSync('technical/sheets/'+name,'<!doctype html><html lang="'+lang+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,follow"><link rel="icon" type="image/svg+xml" href="../../media/logo.svg"><title>'+name+'</title><link rel="stylesheet" href="../../css/fonts.css"><link rel="stylesheet" href="../../css/style.css"></head><body class="export">'+content+'</body></html>');
   row+='<a href="sheets/'+name+'">'+lang.toUpperCase()+'</a> ';
  }
  row+='</td>';
 }
 rows+=row+'<td data-label="CAD"><a href="dxf/'+key+'.dxf" download>DXF ↓</a></td><td data-label="SVG">'+['Front','Side','Plan'].map(v=>'<a href="svg/'+key+'-'+v+'.svg">'+v+'</a>').join(' ')+'</td></tr>';
}
fs.writeFileSync('technical/index.html',`<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,follow"><title>POURBLOCK · Teknik arşiv / Technical library</title><link rel="icon" type="image/svg+xml" href="../media/logo.svg"><link rel="stylesheet" href="../css/fonts.css"><style>.identity{display:inline-flex;align-items:center;gap:.48em;text-decoration:none;font:600 clamp(17px,2.3vw,27px) Inter,Arial,sans-serif;letter-spacing:.16em;padding:0}.identity svg{width:1.22em;height:1.22em}@keyframes pbFinishCycle{0%,100%{fill:#7a4b31}4.17%{fill:#c8965a}8.33%{fill:#c9a23f}12.5%{fill:#d49b2a}16.67%{fill:#b85d28}20.83%{fill:#c4533a}25%{fill:#7d2638}29.17%{fill:#c47d87}33.33%{fill:#8f3529}37.5%{fill:#b89e82}41.67%{fill:#6d9475}45.83%{fill:#6a7b3f}50%{fill:#1f6e58}54.17%{fill:#1e6b7b}58.33%{fill:#4e829e}62.5%{fill:#274472}66.67%{fill:#3b5ba5}70.83%{fill:#6b3fa0}75%{fill:#938274}79.17%{fill:#b36748}83.33%{fill:#b9a387}87.5%{fill:#5f6872}91.67%{fill:#35383d}95.83%{fill:#4b382e}}@media screen and (prefers-reduced-motion:no-preference){.identity svg path{animation:pbFinishCycle 26s linear infinite}}body{font:15px Inter,Arial,sans-serif;color:#25221e;margin:5%}h1{font-size:clamp(26px,4vw,56px);letter-spacing:-.04em;font-weight:400}a{display:inline-block;padding:9px 5px;color:inherit;text-underline-offset:4px}a:hover{background:#ede6df}.table-wrap{overflow:auto}table{width:100%;text-align:left;border-collapse:collapse;white-space:nowrap}th,td{padding:12px;border-bottom:1px solid #ddd}thead{background:#25221e;color:white}small{font-weight:400}
@media screen and (max-width:1200px){
 *{box-sizing:border-box}body{margin:clamp(16px,4vw,40px);line-height:1.5}
 .identity{min-height:44px}.table-wrap{overflow:visible}table{display:block;white-space:normal}
 thead{position:absolute;width:1px;height:1px;clip-path:inset(50%);overflow:hidden}
 tbody{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,325px),1fr));gap:24px 20px}
 tr{display:block;border:1px solid #ccc;min-width:0}
 th{display:block;background:#211e19;color:white;font-size:20px}th small{font-size:13px}
 td{display:flex;align-items:center;gap:6px;padding:3px 9px;flex-wrap:wrap}
 td::before{content:attr(data-label);margin-right:auto;font-size:13px;font-weight:600}
 td a{min-width:44px;min-height:44px;text-align:center;padding:11px 6px;font-size:14px}
 td:last-child{border-bottom:0}
}
</style></head><body><a class="identity" href="../index.html" aria-label="POURBLOCK · Ana sayfa / Home">${vm.runInContext('PB_ICON',context)}<span>POURBLOCK</span></a><h1>Teknik arşiv / Technical library</h1><p>Ön proje · Atölye onayı gerekir / Preliminary · Workshop approval required</p><p>A4 HTML · Ctrl / ⌘ + P → PDF &nbsp; · &nbsp; DXF 1:1 mm &nbsp; · &nbsp; SVG</p><div class="table-wrap"><table><thead><tr><th>Model</th><th>FIN-01</th><th>FIN-02</th><th>FIN-03</th><th>FIN-04</th><th>CAD</th><th>SVG</th></tr></thead><tbody>${rows}</tbody></table></div></body></html>`);
