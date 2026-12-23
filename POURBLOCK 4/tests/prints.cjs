const launch=require('./env.cjs'),assert=require('assert/strict'),fs=require('fs');
const {PRODUCTS,FINISHES}=require('../source/data.json'),{pathToFileURL}=require('url');
(async()=>{
 const b=await launch(),errors=[],issues=[];
 try{
  const p=await b.newPage({offline:true});
  p.on('pageerror',e=>errors.push(e.message));
  await p.emulateMedia({media:'print'});
  const dir='site/technical/sheets/';
  const files=fs.readdirSync(dir).filter(n=>n.endsWith('.html'));
  assert.equal(files.length,336);
  let count=0;
  for(const lang of ['tr','en'])for(const m of PRODUCTS)for(const [s,w] of m.sizes.entries())for(const f of Object.keys(FINISHES)){
   const file=`${lang}-${m.sku}-${w}cm-${f}.html`,sz='SML'[s];
   assert(files.includes(file),file);
   await p.goto(pathToFileURL(dir+file).href);
   const result=await p.evaluate(async()=>{
    const q=s=>document.querySelector(s);
    await Promise.all([document.fonts.ready,...[...document.images].map(im=>im.decode())]);
    return [document.documentElement.lang,q('.sheet .mono').innerText,q('.sheetgrid img').getAttribute('src'),q('.sheetgrid div img').getAttribute('src'),q('dd').innerText,document.querySelectorAll('.drawings svg').length];
   });
   assert.deepEqual(result,[lang,[m.sku,sz,f].join(' / '),`../../media/studio/${m.sku}-${f}-${sz}.webp`,`../../media/finishes/${f}.webp`,[w,m.d,m.h].join(' × ')+' cm',3],file);
   const data=await p.pdf({format:'A4',preferCSSPageSize:true,printBackground:true});
   const pages=(data.toString('latin1').match(/\/Type\s*\/Page\b/g)||[]).length;
   if(pages!==1)issues.push([file,pages]);count++;
  }
  console.log('A4 sheets',count,'language, SKU, dimension, two decoded images, finish and 3 drawings verified. Print page count errors',issues.length,JSON.stringify(issues.slice(0,3)));
  assert.deepEqual(errors,[]);assert.equal(issues.length,0);
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exit(1)})
