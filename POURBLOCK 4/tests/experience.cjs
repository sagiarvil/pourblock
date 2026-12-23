const launch=require('./env.cjs'),assert=require('assert/strict'),fs=require('fs');
const products=require('../source/data.json').PRODUCTS;
(async()=>{
 const b=await launch(),prefix='file://'+process.cwd()+'/site/';
 try{
 const page=await b.newPage({viewport:{width:1366,height:830},offline:true,acceptDownloads:true});page.setDefaultTimeout(6000);
 const errors=[],checks=[];
 page.on('pageerror',e=>errors.push(e.message));
 const click=sel=>page.locator(sel).first().click();
 const go=async file=>{await page.goto(prefix+file);await page.waitForSelector('.menukey')};
 for(let lang of ['tr','en']){
  let mins=[];
  for(const product of products){
   const filename=(lang==='tr'?'tr/'+product.trSlug:product.enSlug)+'.html';
   const plain=fs.readFileSync('site/'+filename,'utf8');
   assert([...plain.matchAll(/<p>(.*?)<\/p>/g)].map(m=>m[1]).join('').length>=3000);
   await go(filename);
   const check=await page.evaluate(async()=>{
    const result=[];
    for(let f=0;f<4;f++){
     for(let s=0;s<3;s++){
      cfg[idx].f=f;cfg[idx].s=s;
      const temp=document.createElement('div');temp.innerHTML=story(idx);
      const n=[...temp.querySelectorAll('.storyPart p')].map(e=>e.textContent).join('').length;
      result.push(n)
     }
    }
    await $('.main-photo').decode();
    return [document.documentElement.lang,sku(idx),document.querySelectorAll('.hamburger b').length,Math.min(...result),document.querySelectorAll('.storyPart').length]
   });
   assert.deepEqual(check.slice(0,3),[lang,product.sku,3]);assert(check[3]>=3000);assert.equal(check[4],5);
   checks.push([lang,product.sku,check[3]]);mins.push(check[3])
  }
  console.log(lang, 'minimum per product across 12 configurations',JSON.stringify(mins))
 }
 fs.writeFileSync('tests/character-counts.csv','language,sku,min_paragraph_characters\n'+checks.map(row=>row.join(',')).join('\n')+'\n');
 await go('tr/index.html');
 await page.evaluate(()=>scrollTo(0,innerHeight*.85));await page.waitForSelector('.featureTile.arrived');await page.waitForTimeout(1200);
 const effects=await page.evaluate(()=>[getComputedStyle($('#families')).backgroundColor,...[...document.querySelectorAll('.featureTile')].map(x=>getComputedStyle(x).getPropertyValue('--delay'))]);
 console.log('effects',effects);assert.equal(effects[0],'rgb(12, 12, 12)');assert.equal(new Set(effects.slice(1)).size,4);
 await click('.featureTile');await page.waitForSelector('#model7');await click('.menukey');
 await page.waitForSelector('dialog[open]');await page.keyboard.press('Escape');await page.waitForSelector('dialog',{state:'hidden'});
 await page.setViewportSize({width:390,height:844});
 await click('.menukey');await click('nav button:nth-child(1)');await click('.menuBack');await click('nav button:nth-child(1)');await click('.tiles a');await page.waitForSelector('#model6');
 await click('.brandJump');await page.fill('#brandName','ACME & <West>');await page.selectOption('#brandStyle','2');
 await click('.brandBloc .primary');await page.fill('#brandName','ACME East');await click('.brandBloc .primary');
 await page.evaluate(()=>location.hash='#/'+semanticRoute('teklif-sepeti'));await page.waitForSelector('.item');
 assert.equal(await page.locator('.item').count(),2);
 await page.evaluate(()=>scrollTo(0,0));await click('button.language');
 assert((await page.locator('.customText').first().innerText()).includes('Company name and logo'));
 for(let [j,txt] of ['ACME','Test','test@example.com'].entries())await page.locator('#details input').nth(j).fill(txt);
 const [download]=await Promise.all([page.waitForEvent('download'),click('#details .primary')]);
 const receipt=fs.readFileSync(await download.path(),'utf8');assert(receipt.includes('ACME &amp; &lt;West&gt;'));assert(receipt.includes('ACME East'));assert(receipt.includes('Company name and logo'));
 console.log('personalised RFQ verified');
 await go('index.html');await click('.menukey');await click('nav button:nth-child(6)');await click('.menuTrade a');await page.waitForSelector('.archiveFiles');
 assert.equal(await page.locator('.archiveFiles a').count(),336);
 for(const href of await page.locator('.archiveFiles a').evaluateAll(nodes=>nodes.map(x=>x.getAttribute('href'))))assert(fs.existsSync('site/'+href.replace(/^\.\.\//,'')),href);
 await page.emulateMedia({reducedMotion:'reduce'});await go('index.html');assert(await page.evaluate(()=>!playing && $('.film video').paused && !$('.featureTile').classList.contains('enter')));
 assert.deepEqual(errors,[]);console.log('28 product pages, 336 descriptions, menu, archive, reduced motion passed');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exit(1)})
