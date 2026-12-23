const launch=require('./env.cjs'), assert=require('assert/strict'), fs=require('fs'), {pathToFileURL}=require('url');
const models=require('../source/data.json').PRODUCTS;
const ordered=[...models.slice(6),...models.slice(0,6)].map(m=>m.sku);
(async()=>{
 const b=await launch();
 try{
  for(let lang of ['tr','en']){
   const width=lang==='tr'?390:1366;
   const p=await b.newPage({offline:true,viewport:{width,height:860}});
   const errors=[];
   p.setDefaultTimeout(6500);p.on('pageerror',e=>errors.push(e.message));
   const open=async path=>{await p.goto(pathToFileURL('site/'+(lang==='tr'?'tr/index':'index')+'.html').href+(path?'#/'+path:''));await p.waitForSelector('.menukey')};
   const isEn=lang==='en';
   const coffeeHref=isEn?'#/office-coffee-stations':'#/kahve-koseleri';
   const rxHref=isEn?'#/reception-desks':'#/karsilama-bankolari';
   const novaHref=isEn?'#/products/nova-portal-office-coffee-station-with-cooler-bay':'#/urunler/nova-portal-sogutucu-yuvali-ofis-kahve-kosesi';
   const go=async path=>{
    await p.evaluate(r=>{location.hash='#/'+semanticRoute(r)},path);
    await p.waitForFunction(r=>{const exp='#/'+semanticRoute(r);return location.hash===exp&&page!==undefined},path);
   };
   const click=sel=>p.locator(sel).first().click(), eq=assert.equal;
   const visible=async sel=>{
    await p.locator(sel).first().evaluate(x=>x.scrollIntoView({block:'center',behavior:'instant'}));
    await p.waitForFunction(sel=>{
     const x=document.querySelector(sel),j=x.getBoundingClientRect();
     return j.top<innerHeight&&j.bottom>0&&x.offsetWidth>0&&getComputedStyle(x).opacity>.99&&getComputedStyle(x).visibility==='visible';
    },sel);
   };
   await open('');
   await click('#motion');
   eq(await p.locator('.filmTitle a').getAttribute('href'),coffeeHref);
   assert((await p.locator('.film.active video').getAttribute('src')).endsWith('media/film/nova.mp4'));
   eq(await p.locator('.browse .mono').innerText(),'01 / 14');
   eq(await p.locator('.series').first().getAttribute('href'),coffeeHref);
   eq(await p.locator('.endlinks a:nth-child(2)').getAttribute('href'),coffeeHref);
   eq(await p.locator('nav button span').first().innerText(),lang==='tr'?'Kahve Köşesi':'Coffee stations');
   await click('.reel button:last-child');eq(await p.locator('.filmTitle a').getAttribute('href'),rxHref);
   await click('.reel button');eq(await p.locator('.filmTitle a').getAttribute('href'),coffeeHref);
   await click('.menukey');await click('nav button');eq(await p.locator('.tiles a').count(),8);
   eq(await p.locator('.tiles a').first().getAttribute('href'),novaHref);
   await click('.navAll');await p.waitForSelector('#card6');await visible('#card6');eq(await p.locator('.card').count(),8);
   await go('katalog');
   assert.deepEqual(await p.locator('.card .code>span:first-child').allTextContents(),ordered);
   const ids=await p.locator('.card').evaluateAll(cs=>cs.map(c=>'#'+c.id));
   for(const id of ids)await visible(id);
   await p.evaluate(()=>scrollTo(0,0));
   console.log(lang,width,'home, film controls, menu, footer, coffee first, 14 cards on screen after scrolling');
   for(const [q,n] of [['KAHVE KÖŞESİ',8],['kahve kosesi',8],['PBTP01',1],['PB TP 01',1],['Coffee stations',8],['BANKO',6],['xyz987654',0]]){
    await p.fill('[type=search]',q);
    eq(await p.locator('.card').count(),n,q);
   }
   await click('.empty button');eq(await p.locator('.card').count(),14);
   await p.selectOption('.filters select','vending');eq(await p.locator('.card').count(),1);
   await click('.filters button:nth-child(3)');eq(await p.locator('.card').count(),6);
   await click('.filters button:first-child');await p.fill('[type=search]','kahve kosesi');
   await visible('#card6');
   await click('#card6 .gallery button:nth-child(3)');await click('#card6 .size:last-child');
   eq(await p.locator('#card6 .mode0 img').count(),1);
   await click('#card6 .swatch:last-child');eq(await p.evaluate(()=>document.activeElement?.ariaPressed),'true');
   await visible('#card10');await click('#card10 h3 a');await p.waitForSelector('#model10');
   await click('.hero .size:first-child');await click('.trail>div:first-child a');await p.waitForSelector('#card10');
   eq(await p.locator('[type=search]').inputValue(),'kahve kosesi');eq(await p.locator('.card').count(),8);
   assert(await p.evaluate(()=>scrollY>100),'list scroll position');
   await go('paketler');await p.evaluate(()=>cfg.forEach(o=>o.f=3));
   const paths=await p.locator('.suite .mini').evaluateAll(links=>links.map(l=>[l.hash,l.querySelector('img').getAttribute('src')]));
   eq(paths.length,12);
   for(let [n,[url,img]] of paths.entries()){
    await p.locator('.suite .mini').nth(n).click();await p.waitForSelector('.hero .main-photo');
    eq(await p.locator('.hero .main-photo').getAttribute('src'),img,url);
    await go('paketler');
   }
   console.log(lang,'search, filter reset, finish and size, keyboard focus, return to list, 12 suite links');
   await go('urun/PB-TP-01/FIN-03/M');
   await p.selectOption('#brandStyle','2');
   await click('.hero .size:last-child');eq(await p.locator('#brandStyle').inputValue(),'2');
   await p.fill('#brandName','B'.repeat(100));await click('.brandBloc .primary');
   await p.fill('#brandName','A');await click('.brandBloc .primary');
   await go('urun/PB-RX-01');await click('.actions .primary');await go('teklif-sepeti');
   eq(await p.locator('.item').count(),3);
   eq(await p.locator('.item small').first().innerText(),'PB-TP-01 / L / FIN-03');
   eq(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
   await click('.item h3 a');await p.waitForSelector('#brandName');eq(await p.locator('#brandName').inputValue(),'B'.repeat(100));
   await go('teklif-sepeti');
   for(let [i,v] of ['   ','Name','test@example.com'].entries())await p.locator('#details input').nth(i).fill(v);
   eq(await p.locator('form').evaluate(x=>x.checkValidity()),false);
   await p.locator('#details input').first().fill('Example Co');eq(await p.locator('form').evaluate(x=>x.checkValidity()),true);
   await click('.item .remove');eq(await p.locator('.item').count(),2);await click('.titlebar .light');eq(await p.locator('.item').count(),3);
   assert(await p.evaluate(()=>{
    const item=suiteItems(B[0])[0];cart=[{...item,q:9999}];const raw=JSON.stringify(cart);
    addSuite(0);
    return JSON.stringify(cart)===raw&&!!$('#status').textContent;
   }));
   await go('arsiv');
   eq(await p.locator('.archiveRow h3 small').first().innerText(),'PB-TP-01');
   const files=await p.locator('.archiveFiles a').evaluateAll(links=>links.map(l=>l.getAttribute('href')));
   eq(new Set(files).size,336);files.forEach(f=>assert(fs.existsSync('site/'+f.replace(/^\.\.\//,'')),f));
   await p.evaluate(()=>localStorage.setItem('pourblock.studio.v3',JSON.stringify({cart:[null,{i:122,f:0,s:1,q:1},{i:6,f:2,s:0,q:1}],unit:18,cfg:[[22,3],null]})));
   await p.reload();assert.deepEqual(await p.evaluate(()=>[cart.length,cart[0].i,unit]),[1,6,0]);
   await p.evaluate(()=>localStorage.setItem('pourblock.studio.v3','{'));
   await p.reload();eq(await p.evaluate(()=>cart.length),0);
   await p.evaluate(()=>location.hash='#/kahve');
   await p.waitForFunction(exp=>location.hash===exp&&page==='kahve',coffeeHref);
   await p.evaluate(()=>location.hash='#/urun/INVALID');await p.waitForSelector('.filmTitle');eq(await p.locator('.filmTitle a').getAttribute('href'),coffeeHref);
   console.log(lang,'quote grouping, company retention, whitespace, undo, 9999 limit, 336 archive links, storage and invalid URL recovery passed');
   assert.deepEqual(errors,[]);await p.close();
  }
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exit(1)})
