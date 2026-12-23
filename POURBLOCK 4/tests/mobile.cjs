const launch=require('./env.cjs'), assert=require('assert/strict'), {pathToFileURL}=require('url');
const sizes=[
 [320,480],[320,568],[344,882],[360,640],[360,740],[375,667],[375,812],[390,664],[390,844],[393,852],[402,874],[412,915],[414,896],[428,926],[430,932],[480,800],
 [539,720],[600,800],[768,1024],[800,1280],[820,1180],[912,1368],[1024,1366],[900,1440]
].flatMap(([w,h])=>[[w,h],[h,w]]).concat([[320,320],[360,460],[480,490],[550,740],[768,768],[800,800],[1024,600],[1024,1024],[1366,768],[1440,900],[1280,800],[1920,1080],[2560,1080],[390,844,47,34,0],[844,390,0,21,47],[320,568,20,10,0],[568,320,0,16,22]]);
(async()=>{
 const b=await launch();const problems=[];let checks=0,minimum=Infinity;
 try{
 const p=await b.newPage({isMobile:true,hasTouch:true,offline:true,reducedMotion:'reduce',viewport:{width:390,height:844}});
 p.setDefaultTimeout(5500);p.on('pageerror',e=>problems.push(e.message));
 for(const locale of ['index','tr/index']){
  await p.goto(pathToFileURL('site/'+locale+'.html').href);
  await p.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.images].map(i=>i.decode()))});
  for(const [width,height,top=0,bottom=0,side=0] of sizes){
   await p.setViewportSize({width,height});
   const outcome=await p.evaluate(async([width,height,top,bottom,side])=>{
    const root=document.documentElement,issues=[];
    for(const [k,v] of Object.entries({top,bottom,left:side,right:side})) root.style.setProperty('--cut-'+k,v+'px');
    await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
    const rect=s=>$(s).getBoundingClientRect();
    const hit=(a,b)=>a.left<b.right-.25&&a.right>b.left+.25&&a.top<b.bottom-.25&&a.bottom>b.top+.25;
    const bounds=(a,x,y,w,h)=>({left:a.left+x,top:a.top+y,right:a.left+x+w,bottom:a.top+y+h});
    const row=['.menukey','.top .wordmark','.tools','.filmTitle h1','.filmTitle .discover','.reel','.reelRight'];
    if(innerWidth!==width||root.scrollWidth>width+1||Math.abs(rect('.cinema').height-height)>1)issues.push(['viewport',innerWidth,root.scrollWidth,rect('.cinema').height]);
    if(document.querySelectorAll('h1').length!==1)issues.push('H1');
    let gap=Infinity;
    for(let i=0;i<2;i++){
     slide=i;runFilm();
     const v=$('.film.active video'),r=v.getBoundingClientRect(),css=getComputedStyle(v),cover=css.objectFit==='cover';
     const w=(cover?Math.max:Math.min)(r.width,r.height*16/9),h=w*9/16;
     const [px,py]=css.objectPosition.split(' ').map(x=>parseFloat(x)/100);
     const area=bounds(r,(r.width-w)*px,(r.height-h)*py,w,h);
     // Union of the body extents in the poster, first and last frames.
     // The clip only zooms in, about a fixed point. The endpoints bound the whole movement.
     const box=i?[.381,.376,.948,.76]:[.413,.115,.904,.848];
     const product=bounds(area,box[0]*w,box[1]*h,(box[2]-box[0])*w,(box[3]-box[1])*h);
     const edge=Math.min(product.left,product.top,width-product.right,height-product.bottom);
     gap=Math.min(gap,edge);
     if(edge<1.5||product.top<top||product.bottom>height-bottom)issues.push([i,'clipping',product]);
     const controls=row.map(rect);
     for(const [a,x] of controls.entries()){
      if(x.left<side-1||x.right>width-side+1||x.top<top-1||x.bottom>height-bottom+1)issues.push([i,'unsafe',row[a]]);
      if(a===3){
       if($(row[a]).scrollWidth>x.width+2)issues.push([i,'title overflow']);
       continue;
      }
      if(hit(x,product))issues.push([i,'object overlap',row[a]]);
      for(let j=a+1;j<row.length;j++)if(hit(x,controls[j]))issues.push([i,'control overlap',row[a],row[j]]);
     }
     const content=document.createRange();content.selectNodeContents($('.filmTitle h1'));
     if([...content.getClientRects()].some(line=>line.width>0&&hit(line,product)))issues.push([i,'text overlap']);
     for(const a of document.querySelectorAll('.cinema button,.cinema a,.top button,.top a')){
       const s=a.getBoundingClientRect();if(s.width>0&&(s.height<43.9||s.width<43.9))issues.push(['tap size',a.className])
     }
    }
    for(const im of document.querySelectorAll('.roomFrame img')){
     if(getComputedStyle(im).objectFit!=='contain'||im.clientHeight<1||im.clientWidth<1)issues.push('photo framing')
    }
    return {issues,gap}
   },[width,height,top,bottom,side]);
   checks+=2;minimum=Math.min(minimum,outcome.gap);
   if(outcome.issues.length)problems.push([locale,width,height,top,bottom,side,outcome.issues]);
  }
 }
 console.log('Hero scenarios',checks,'at',sizes.length,'viewport / inset combinations x two slides x TR/EN. Min. object edge margin',minimum.toFixed(1),'CSS px. Failed viewport cases',problems.length);
 if(problems.length)console.log(JSON.stringify(problems.slice(0,18)));
 assert.equal(problems.length,0);
 await p.evaluate(()=>document.documentElement.removeAttribute('style'));
 await p.setViewportSize({width:390,height:844});
 await p.locator('.menukey').tap();await p.locator('nav button').first().tap();await p.waitForSelector('.tiles');
 await p.setViewportSize({width:1150,height:740});
 await p.waitForFunction(()=>!document.querySelector('dialog').open&&!document.documentElement.classList.contains('locked'));
 await p.setViewportSize({width:390,height:844});
 await p.locator('.reel button').first().tap();assert.equal(await p.locator('.discover').first().getAttribute('href'),'#/kahve-koseleri');
 await p.locator('.discover').first().tap();await p.waitForSelector('#card6');
 await p.locator('#card6 .swatch').last().tap();await p.locator('#card6 .size').last().tap();
 assert((await p.locator('#card6 .main-photo').getAttribute('src')).endsWith('media/studio/PB-TP-01-FIN-04-L.webp'));
 console.log('Touch menu, breakpoint reset, film navigation, category, finish and width passed.');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exit(1)})
