const {chromium}=require('playwright');
module.exports=async()=>await chromium.launch({executablePath:process.env.PB_CHROME||undefined,headless:true,args:['--disable-dev-shm-usage']});
