const launch=require('./env.cjs'),assert=require('assert/strict'),fs=require('fs'),{pathToFileURL}=require('url');
const d=fs.readFileSync('site/media/logo.svg','utf8').match(/ d="([^"]+)"/)[1];
const slots=['.top .wordmark','.leftPane .wordmark','#foot .wordmark'];
(async()=>{
 const b=await launch();try{
 const p=await b.newPage({offline:true,reducedMotion:'reduce'}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(7000);
 let total=0;
 for(const lang of ['index','tr/index']){
  await p.goto(pathToFileURL('site/'+lang+'.html').href);await p.evaluate(()=>document.fonts.ready);
  for(const route of ['','kahve','bankolar','katalog','paketler','malzemeler','bayi-portali','teklif-sepeti','arsiv','urun/PB-TP-01','sartname/PB-TP-01']){
   if(route)await p.evaluate(r=>{location.hash='#/'+semanticRoute(r)},route);
   await p.waitForFunction(r=>page===r.split('/')[0],route);
   for(const sel of slots){
    assert.equal(await p.locator(sel+' svg path').getAttribute('d'),d);
    assert.equal(await p.locator(sel).getAttribute('href'),'#/');
   }
   assert.equal(await p.locator('.top .wordmark svg path').evaluate(x=>getComputedStyle(x).fill),route?'rgb(25, 25, 23)':'rgb(255, 255, 255)');
   for(const width of [320,360,375,390,430,550,551,768,850,851,1024,1366,1920]){
    await p.setViewportSize({width,height:880});
    const test=await p.evaluate(()=>{
     const box=sel=>document.querySelector(sel).getBoundingClientRect();
     const logo=box('.top .wordmark'),left=box('.menukey'),right=box('.tools'),icon=box('.top .wordmark svg');
     return logo.left-left.right>2&&right.left-logo.right>2&&Math.abs(icon.width-icon.height)<1&&icon.width>14&&logo.height>=44
    });
    assert(test,[route,lang,width].join(' / '));total++;
   }
  }
  await p.locator('.top .wordmark').click();await p.waitForSelector('.filmTitle');
  await p.setViewportSize({width:320,height:660});
  await p.locator('.menukey').click();await p.waitForSelector('dialog[open]');
  assert(await p.evaluate(()=>$('.drawerClose').getBoundingClientRect().left>$('.leftPane .wordmark').getBoundingClientRect().right));
  await p.locator('.leftPane .wordmark').click();await p.waitForSelector('dialog',{state:'hidden'});
  await p.locator('#foot .wordmark').click();await p.waitForFunction(()=>scrollY===0);
 }
 const dir='site/technical/sheets/';
 const list=fs.readdirSync(dir).filter(s=>s.endsWith('.html'));
 for(const file of list)assert(fs.readFileSync(dir+file,'utf8').includes('d="'+d+'"'),file);
 assert.equal(list.length,336);
 await p.goto(pathToFileURL('site/technical/index.html').href);
 assert.equal(await p.locator('.identity path').getAttribute('d'),d);
 for(const f of ['a4','summary','rfq'])assert(fs.readFileSync('tests/qa/'+f+'.html','utf8').includes('d="'+d+'"'));
 assert.deepEqual(errors,[]);console.log('Favicon path verified in header, menu, footer, technical archive, 336 sheets and 3 exports. Header geometry checks:',total,'passed.');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exit(1)})
