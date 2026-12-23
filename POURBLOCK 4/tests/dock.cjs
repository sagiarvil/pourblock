const launch=require('./env.cjs'),assert=require('assert/strict');
(async()=>{let b=await launch();try{
 const p=await b.newPage({viewport:{width:360,height:760},offline:true});p.setDefaultTimeout(4500);
 for (const [lang,slug] of [['tr/','nova-portal-sogutucu-yuvali-ofis-kahve-kosesi'],['','nova-portal-office-coffee-station-with-cooler-bay']]){
 await p.goto('file://'+process.cwd()+'/site/'+lang+slug+'.html');
 await p.evaluate(()=>{document.querySelector('.storyPart').scrollIntoView()});
 await p.waitForSelector('.orderDock:not([hidden])');
 assert(await p.locator('.orderDock').evaluate(e=>e.scrollWidth<=e.clientWidth));
 await p.locator('.editPick').click();await p.waitForSelector('.orderDock',{state:'hidden'});
 await p.waitForFunction(()=>document.querySelector('.hero').getBoundingClientRect().top>0);
 await p.evaluate(()=>{document.querySelector('.storyPart').scrollIntoView()});
 await p.locator('.orderDock .primary').click();await p.waitForSelector('.item');
 }
 console.log('TR and EN mobile order bar, edit, quote verified')
}finally{await b.close()}})()
