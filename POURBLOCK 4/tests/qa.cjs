const launch=require('./local.cjs'),assert=require('assert/strict'),fs=require('fs');
(async()=>{const b=await launch();try{
 fs.mkdirSync('tests/qa',{recursive:true});
 const p=await b.newPage({offline:false,viewport:{width:1440,height:960},acceptDownloads:true});p.setDefaultTimeout(5000);let errors=[];
 p.on('pageerror',e=>{errors.push(e.message);console.error(e.message)});p.on('requestfailed',r=>!r.url().endsWith('.mp4')&&errors.push(r.url().slice(0,70)));
 await p.goto('file://'+process.cwd()+'/site/tr/index.html');await p.evaluate(()=>document.fonts.ready);
 const click=async x=>await p.locator(x).first().click(),route=async pg=>{await p.evaluate(url=>{location.hash='#/'+semanticRoute(url)},pg);await p.waitForFunction(url=>{const exp='#/'+semanticRoute(url);return window.location.hash===exp&&page===url.split('/')[0]},pg)};
 const shot=async n=>{await p.evaluate(()=>Promise.all([...document.images].map(i=>i.decode())));await p.screenshot({path:'tests/'+n+'.jpg',quality:93})};
 const dl=async(selector,path)=>{let [d]=await Promise.all([p.waitForEvent('download'),click(selector)]);console.log(d.suggestedFilename());await d.saveAs('tests/qa/'+path)};
 await click('#model6 .thumb:nth-child(2)');await click('#model6 .swatch:nth-child(2)');await click('#model6 .size:nth-child(3)');await shot('dark');
 await click('#model6 .actions .primary');await click('#model6 .swatch:nth-child(3)');await click('#model6 .size:first-child');await click('#model6 .actions .primary');
 await click('#model6 .filelinks a');await p.waitForSelector('#tech6');await click('.hero .thumb:nth-child(3)');await click('.hero .gallery .seg button:nth-child(3)');assert.equal(await p.evaluate(()=>cfg[6].cad),2);
 await click('#model6 .swatch:nth-child(4)');await shot('stone');await dl('.filelinks button','live.dxf');
 await click('.filelinks a');await p.waitForSelector('.sheet');await dl('.printnav .dark','a4.html');await shot('a4');
 await click('.cart');await p.waitForSelector('.item');assert.equal(await p.locator('.item').count(),2);await click('.item .step button:last-child');await shot('rfq');
 await p.locator('#details input').nth(0).fill('Örnek & <Ofis>');await p.locator('#details input').nth(1).fill('T. Kontrol');await p.locator('#details input').nth(2).fill('test@example.com');await dl('#details .primary','rfq.html');
 await route('paketler');await click('.suite .primary');await route('malzemeler');await click('.matgrid article:nth-child(4) button');await p.waitForSelector('#card6');
 assert(await p.evaluate(()=>cfg.every(o=>o.f===3)));
 await click('.language');await click('.menukey');await p.selectOption('#directory select','2');await p.waitForSelector('#card6');await shot('english');
 await route('bayi-portali');await dl('.titlebar .dark','summary.html');
 await route('katalog');await click('.language');await click('.menukey');await p.selectOption('#directory select','0');
 console.log('interactive downloads ok'); 
 let result=await p.evaluate(async()=>{
 const a=(x,m)=>{if(!x)throw Error(m)},root=i=>$('#card'+i),spin=async()=>new Promise(r=>requestAnimationFrame(r)),im=async el=>{await el.decode();a(el.naturalWidth>0,'broken image')};
 let seen=new Set(),fingerprints=new Set(),samples=[],c=document.createElement('canvas');c.width=288;c.height=162;let ctx=c.getContext('2d',{willReadFrequently:true});
 for(let i=0;i<14;i++){
 let fs=[];for(let f=0;f<4;f++){let prev=0;
 for(let s=0;s<3;s++){
 let choose=(cls,j)=>root(i).querySelectorAll(cls)[j].click();
 choose('.gallery .seg button',1);choose('.swatch',f);a(cfg[i].v===0,'Auto switch');choose('.size',s);
 const el=root(i).querySelector('.main-photo');await im(el);
 a(el.getAttribute("src")===asset(STUDIO[[i,f,s].join('-')][0]),'mismatched src');a(el.naturalWidth===1536,'width');a(getComputedStyle(el).borderRadius==='0px','radius');
 a(root(i).querySelector('.measure').innerText.includes(P[i].sizes[s]+' cm'),'size label');
 a(root(i).querySelectorAll('.swatch')[f].ariaPressed==='true','pressed finish');a(root(i).querySelectorAll('.size')[s].ariaPressed==='true','pressed size');
 seen.add(el.src);ctx.drawImage(el,0,0,c.width,c.height);const pixels=ctx.getImageData(0,0,288,162).data;
 let l=288,r=0,h=1,col=0;for(let j=0;j<pixels.length;j+=4){h=Math.imul(h^pixels[j],16777619);let X=(j/4)%288;if(pixels[j]+pixels[j+1]+pixels[j+2]<692){l=Math.min(l,X);r=Math.max(r,X)}col+=pixels[j+1]}
 a(pixels[0]>=253&&pixels[1]>=253&&pixels[2]>=253,'nonwhite');
 a(r-l>prev,'rendered width '+[i,f,s,prev,r-l].join('/'));prev=r-l;
 fingerprints.add(h);if(s===1)fs.push(Math.round(col/46656))
 }}samples.push([i,fs])}
 for(let v of [1,2,0]){document.querySelectorAll('#globalmode button')[v].click();a(document.querySelectorAll('.card .mode'+v).length===14,'global view')}
 return {unique:seen.size,pixels:fingerprints.size,samples}
 });
 console.log(JSON.stringify(result));assert.equal(result.pixels,168);
 let detailRes=await p.evaluate(async()=>{let cnt=0;
 for(let i=0;i<14;i++){page='urun';idx=i;cfg[i].v=0;draw();
 for(let f=0;f<4;f++){for(let s=0;s<3;s++){
 document.querySelectorAll('.hero .thumb')[2].click();document.querySelectorAll('.hero .swatch')[f].click();document.querySelectorAll('.hero .size')[s].click();
 let el=$('.hero .main-photo');await el.decode();
 if(el.getAttribute("src")!==asset(STUDIO[[i,f,s].join('-')][0])||!$('.hero .labels span').textContent.includes(finish(cfg[i]))||!$('#drawing svg').textContent.includes(P[i].sizes[s]*10))throw Error('detail '+[i,f,s]);cnt++}}
 for(let j=0;j<4;j++){document.querySelectorAll('.hero .thumb')[j].click();if(j===2){for(let k=0;k<3;k++)document.querySelectorAll('.hero .gallery .seg button')[k].click()}else await $('.hero .main-photo').decode()}
 }
 return cnt});
 console.log('detail',detailRes);assert.equal(detailRes,168);console.log('browser errors',errors);assert.deepEqual(errors,[]);
}finally{await b.close()}})().catch(e=>{console.error(e);process.exit(1)})
