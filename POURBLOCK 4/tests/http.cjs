const launch=require('./env.cjs'),assert=require('assert/strict'),http=require('http'),path=require('path'),fs=require('fs');
const root=path.resolve('site'),errors=[];
const server=http.createServer((req,res)=>{
 const u=new URL(req.url,'http://127.0.0.1');
 const pPath=u.pathname.endsWith('/')?u.pathname+'index.html':u.pathname;
 const file=path.resolve(root,'.'+pPath);
 if(!file.startsWith(root+path.sep)||!fs.existsSync(file)||!fs.statSync(file).isFile()){
  errors.push('HTTP 404 '+u.pathname);res.writeHead(404);return res.end()
 }
 const size=fs.statSync(file).size;
 const mime={'.webp':'image/webp','.svg':'image/svg+xml','.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css','.mp4':'video/mp4','.xml':'application/xml','.xsl':'text/xsl; charset=utf-8','.dxf':'application/dxf'};
 const headers={'Content-Type':mime[path.extname(file)]||'application/octet-stream','Accept-Ranges':'bytes'};
 const match=req.headers.range?.match(/^bytes=(\d+)-(\d*)$/);
 const start=match?+match[1]:0,end=Math.min(size-1,match?.[2]?+match[2]:size-1);
 if(start>end){res.writeHead(416);return res.end()}
 if(match)headers['Content-Range']='bytes '+start+'-'+end+'/'+size;
 headers['Content-Length']=end-start+1;res.writeHead(match?206:200,headers);
 const stream=fs.createReadStream(file,{start,end});res.on('close',()=>stream.destroy());stream.pipe(res);
});
(async()=>{
 const b=await launch();
 try{
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 const origin='http://127.0.0.1:'+server.address().port;
 const p=await b.newPage({viewport:{width:1440,height:900},acceptDownloads:true});
 p.setDefaultTimeout(8000);
 p.on('pageerror',e=>errors.push(e.message));p.on('response',r=>{if(r.status()>=400)errors.push(r.url())});
 const click=sel=>p.locator(sel).first().click();
 const read=async sel=>{let [d]=await Promise.all([p.waitForEvent('download'),click(sel)]);return [d.suggestedFilename(),fs.readFileSync(await d.path(),'utf8')]};
 await p.goto(origin+'/tr/');await p.waitForSelector('.filmTitle');
 await p.waitForTimeout(450);await click('#motion');
 let time=await p.evaluate(()=>$('.cinema').remaining);
 assert(time>0&&time<9700);await p.waitForTimeout(250);await click('#motion');
 assert.equal(await p.evaluate(()=>$('.cinema').remaining),time);
 await p.waitForTimeout(280);await click('.menukey');
 assert(await p.evaluate(t=>$('.cinema').remaining<t&&$('.film.active video').paused,time));
 await p.keyboard.press('Escape');await p.waitForSelector('dialog',{state:'hidden'});
 await click('#motion');
 for(const [i,url] of ['kahve','bankolar','katalog','malzemeler','paketler','bayi-portali'].entries()){
  await click('.menukey');await click('nav button:nth-child('+(i+1)+')');await click('.navAll');
  await p.waitForFunction(url=>page===url,url);assert(await p.evaluate(()=>!$('#directory').open&&!document.documentElement.classList.contains('locked')));
 }
 console.log('HTTP film pause, resume, menu lock, six navigation destinations passed');
 for(let [i,v] of ['Example Co','Test','test@example.com','İzmir'].entries())await p.locator('form input').nth(i).fill(v);
 await p.fill('form textarea','Design <plan> & order');
 const [trade,doc]=await read('form .primary');assert.equal(trade,'POURBLOCK-Trade.html');assert(doc.includes('Design &lt;plan&gt; &amp; order'));
 await p.evaluate(()=>{Object.defineProperty(navigator,'clipboard',{value:undefined,configurable:true});document.execCommand=()=>false});
 const [txt,raw]=await read('form .light');assert.equal(txt,'POURBLOCK.txt');assert(raw.includes('İzmir'));
 await p.goto(origin+'/index.html#/urun/PB-TP-01/FIN-04/S');
 await p.waitForSelector('#model6');
 assert(p.url().endsWith('#/products/nova-portal-office-coffee-station-with-cooler-bay/roman-travertine-and-smoked-oak/220cm'));
 await click('.hero .size:nth-child(3)');await click('.hero .swatch:nth-child(3)');
 assert(p.url().endsWith('#/products/nova-portal-office-coffee-station-with-cooler-bay/alabaster-white-and-nordic-oak/300cm'));
 await p.reload();assert.equal(await p.locator('.hero .main-photo').getAttribute('src'),'media/studio/PB-TP-01-FIN-03-L.webp');
 await click('details summary');
 const input='details input[type=file]';
 await p.setInputFiles(input,{name:'bad.png',mimeType:'image/png',buffer:Buffer.from('not an image')});
 await p.waitForFunction(()=>$('#status').textContent==='Unable to read image.');
 await p.setInputFiles(input,'site/media/studio/PB-TP-01-FIN-03-L.webp');
 await p.waitForSelector('details .personal');
 assert(await p.evaluate(()=>$('.hero .main-photo').src.startsWith('data:image/webp;base64,')));
 const [name,data]=await read('details .personal');
 assert.equal(name,'photos.js');const payload=JSON.parse(data.split('window.PB_PHOTOS=')[1]);
 assert.deepEqual(Object.keys(payload.photos),['6-2-2']);
 await click('.hero .swatch:nth-child(4)');assert(await p.evaluate(()=>!$('.hero .main-photo').src.startsWith('data:')));
 await click('.hero .swatch:nth-child(3)');await click('details summary');await click('details button.dark:not(.personal)');
 assert.equal(await p.locator('.hero .main-photo').getAttribute('src'),'media/studio/PB-TP-01-FIN-03-L.webp');
 await click('.actions .primary');await p.goto(origin+'/cantilever-executive-reception-desk.html');await click('.cart');await p.waitForSelector('.item');
 assert.equal(await p.locator('.item small').innerText(),'PB-TP-01 / L / FIN-03');
 await p.goto(origin+'/technical/index.html');
 assert.equal(await p.locator('tbody tr').count(),42);
 assert.equal(await p.locator('tbody tr a').count(),504);
 assert.equal(await p.locator('tbody th small').first().innerText(),'PB-TP-01-220cm');
 console.log('HTTP trade form, clipboard download fallback, deep link reload, image validation/upload/export/reset, quote across pages, 504 archive entries passed');
 const jsOff=await b.newPage({javaScriptEnabled:false});
 for(const filename of ['tr/index','index']){
  await jsOff.goto(origin+'/'+filename+'.html');
  assert.equal(await jsOff.locator('main li').count(),14);
  assert((await jsOff.locator('main li').first().innerText()).startsWith('Nova Portal'));
 }
 assert.deepEqual(errors,[]);console.log('TR/EN HTML fallback, no HTTP or uncaught JS errors');
 }finally{server.close();await b.close()}
})().catch(e=>{console.error(e);process.exit(1)})
