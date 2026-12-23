const launch=require('./env.cjs'),assert=require('assert/strict'),fs=require('fs');
(async()=>{const b=await launch();try{const p=await b.newPage({offline:true});let issues=[],count=0,errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+process.cwd()+'/site/index.html');await p.evaluate(()=>document.fonts.ready);await p.evaluate(()=>{insert({i:1,f:2,s:0,q:3});insert({i:6,f:3,s:2,q:1})});
for(let page of ['', 'urun','sartname','teklif-sepeti','bayi-portali','malzemeler','paketler','kahve','bankolar','katalog','arsiv']){
 for(let l of [false,true]){
 await p.evaluate(([pg,l])=>{page=pg;idx=1;en=l;unit=l?2:0;cfg[1].f=2;draw()},[page,l]);
 for(let width of [320,360,390,530,730,791,900,1114,1366]){
 await p.setViewportSize({width,height:830});let err=await p.evaluate(()=>{let W=innerWidth,probs=Array.from(document.querySelectorAll('button, .filelinks, .sizes,.labels, .nav, .thumbs, .swatches,.item,.seg, h1,nav')).filter(e=>e.scrollWidth>e.clientWidth+2&&e.getClientRects().length).map(x=>[x.className||x.tagName,x.scrollWidth-x.clientWidth]);return [document.documentElement.scrollWidth-W,probs.slice(0,4)]});
 count++;if(err[0]>0||err[1].length)issues.push([page,l,width,...err])}
 }}
 console.log('layout',count,issues.length,JSON.stringify(issues.slice(0,30)));console.log('errors',errs);assert.deepEqual(issues,[]);assert.deepEqual(errs,[]);
 for(let n of ['a4','rfq','summary']){await p.goto('file://'+process.cwd()+'/tests/qa/'+n+'.html');console.log(n,await p.evaluate(async()=>{await Promise.all([...document.images].map(x=>x.decode()));return [document.images.length,document.body.innerText.slice(0,120)]}))}
}finally{await b.close()}})().catch(e=>{console.error(e);process.exit(1)})
