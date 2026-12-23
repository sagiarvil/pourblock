const launch=require('./env.cjs'),assert=require('assert/strict'),{pathToFileURL}=require('url');
const deviceSizes=[[320,568],[360,640],[375,812],[390,844],[430,932],[568,320],[640,360],[740,360],[844,390],[932,430],[768,1024],[1024,768]];
(async()=>{
 const b=await launch();
 let tests=0;const errors=[];
 try{
  const p=await b.newPage({offline:true,isMobile:true,hasTouch:true,reducedMotion:'reduce'});p.on('pageerror',e=>errors.push(e.message));
  await p.goto(pathToFileURL('site/index.html').href);
  await p.evaluate(async()=>{
    await document.fonts.ready;
    insert({i:4,f:2,s:0,q:9999,brand:{name:'B'.repeat(100),mode:2}});insert({i:6,f:3,s:2,q:1});
    cfg.forEach(o=>{o.s=2;o.f=3})
  });
  for(const dest of ['', 'kahve','bankolar','katalog','paketler','malzemeler','bayi-portali','teklif-sepeti','arsiv','sartname',...Array.from({length:14},(_,i)=>i)]){
   for(const english of [false,true]){
    await p.evaluate(([r,l])=>{page=typeof r==='number'?'urun':r;idx=typeof r==='number'?r:6;en=l;unit=l?2:1;catFilter=r==='kahve'?'coffee':r==='bankolar'?'reception':'all';draw();scrollTo(0,0)},[dest,english]);
    for(const [width,height] of deviceSizes){
     await p.setViewportSize({width,height});
     const issues=await p.evaluate(w=>{
      const issues=[];
      if(innerWidth!==w||document.documentElement.scrollWidth>w+1)issues.push(['page',innerWidth,document.documentElement.scrollWidth]);
      const sel='.top button,.top a,#app button,.orderDock,.hero,.gallery,.stage,#app a,.ctrl,.filelinks,h1,h2,h3,p,.seg,.card,.suite,.step,.brandBloc,.item,.thumbs,.size,.swatch,input,textarea,select,.columns,.drawings figure,figure figcaption,.rows,.labels,.sheet,#foot a,.orderDock';
      for(const el of document.querySelectorAll(sel)){
       const r=el.getBoundingClientRect();if(!r.width||!r.height)continue;
       if(r.left< -1||r.right>w+1||el.clientWidth>0&&el.scrollWidth>el.clientWidth+3&&!el.matches('input,textarea,select'))
        issues.push([el.className||el.tagName,Math.round(r.left),Math.round(r.right),el.scrollWidth-el.clientWidth,el.innerText.slice(0,28)]);
      }
      const rect=sel=>document.querySelector(sel)?.getBoundingClientRect();
      if(rect('.menukey').right>rect('.top .wordmark').left||rect('.top .wordmark').right>rect('.tools').left)issues.push(['brand overlap']);
      return issues.slice(0,3)
     },width);
     if(issues.length)errors.push([dest,english,width,issues]);tests++;
    }
   }
  }
  await p.goto(pathToFileURL('site/technical/index.html').href);
  for(const [width,height] of deviceSizes){
   await p.setViewportSize({width,height});
   const report=await p.evaluate(()=>[
    document.documentElement.scrollWidth<=innerWidth,
    document.querySelectorAll('td[data-label]').length,
    [...document.querySelectorAll('td a')].every(a=>a.offsetWidth>=44&&a.offsetHeight>=44&&a.getBoundingClientRect().right<=innerWidth)
   ]);
   assert.deepEqual(report,[true,252,true]);
  }
  console.log('Separate mobile archive: 504 links, 12 viewport sizes, 44px minimum targets passed.');
  console.log('Touch layouts incl. 14 products, two locales, 12 sizes, 100-character company name and 9,999 quantity. Total',tests,'failed',errors.length);
  if(errors.length)console.log(JSON.stringify(errors.slice(0,18)));assert.equal(errors.length,0);
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exit(1)})
