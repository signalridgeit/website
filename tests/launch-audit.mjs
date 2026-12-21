// Supply an isolated tool directory containing playwright-core and axe-core.
import {createRequire} from 'node:module';
import {readFileSync,writeFileSync} from 'node:fs';
import {join} from 'node:path';
const [dir,base] = process.argv.slice(2);
const require=createRequire(join(dir,'package.json'));
const {chromium}=require('playwright-core');
const paths=[...readFileSync('dist/sitemap-0.xml','utf8').matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>new URL(m[1]).pathname);
paths.push('/contact/thanks/');
const browser=await chromium.launch({channel:'chrome',headless:true});
const records=[];
try {
 const context=await browser.newContext({reducedMotion:'reduce'});
 const queue=[...paths];
 await Promise.all([1,2,3].map(async()=>{
  const page=await context.newPage();
  page.setDefaultTimeout(15000);
  while(queue.length) {
   const path=queue.shift();
   const record={path,issues:[]};
   records.push(record);
   const errors=record.issues;
   const error=m=>{if(m.type()==='error')errors.push(m.text().slice(0,150))};
   page.on('console',error);
   try {
    await page.setViewportSize({width:375,height:812});
    const res=await page.goto(base+path,{waitUntil:'load',timeout:45000});
    if(res.status()!==200) errors.push('HTTP '+res.status());
    await page.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.images].map(i=>{i.loading='eager';return i.decode().catch(()=>{})}))});
    const details=await page.evaluate(()=>({
     images:[...document.images].filter(i=>!i.naturalWidth||!i.hasAttribute('alt')).length,
     placeholders:document.querySelectorAll('.ph,.photo__ph').length,
     h1:document.querySelectorAll('h1').length,
     title:document.title, canonical:document.querySelector('link[rel=canonical]')?.href,
     description:document.querySelector('meta[name=description]')?.content,
     links:[...document.links].map(a=>a.getAttribute('href')),
     ids:[...document.querySelectorAll('[id]')].map(a=>a.id),
    }));
    Object.assign(record,details);
    if(details.images||details.h1!==1||!details.description||!details.title||details.canonical!=='https://signalridgeit.com'+path)errors.push('metadata or images');
    const script=readFileSync(require.resolve('axe-core/axe.min.js'),'utf8');
    await page.evaluate(script);
    for (const width of [375,320,768,1080,1440]) {
     await page.setViewportSize({width,height:width<800?812:900});
     const overflow=await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
     if(overflow>1)errors.push('overflow '+width+' by '+overflow);
     if(width===375||width===1440){
      const violations=await page.evaluate(async()=> (await window.axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']}})).violations.map(v=>[v.id,v.nodes.slice(0,3).map(n=>[n.target.join(' '),n.failureSummary.slice(0,175)])]));
      for (const item of violations)errors.push([width,...item]);
     }
    }
    if(path==='/'){
      await page.setViewportSize({width:375,height:600});
      await page.locator('summary').first().focus();
      await page.keyboard.press('Enter');
      if(!await page.locator('.nav-mobile nav').isVisible())errors.push('mobile menu');
    }
    if(path.startsWith('/resources/')&&path!='/resources/'){
      await page.locator('input[type=checkbox]').first().check();
      await page.locator('button[type=reset]').click();
      if(await page.locator(':checked').count()||!await page.locator('[data-print]').isVisible())errors.push('checklist');
    }
   } catch(e){errors.push(String(e).slice(0,200))}
   page.off('console',error);
  }
 }));
} finally {await browser.close()}
for(const r of records)for(const link of r.links||[]){
 if(!link?.startsWith('/')&&!link?.startsWith('#'))continue;
 const u=new URL(link,base+r.path);
 const dest=records.find(x=>x.path===u.pathname);
 if(!dest||u.hash&&!dest.ids?.includes(u.hash.slice(1)))r.issues.push('link '+link);
}
writeFileSync(join(dir,'audit.json'),JSON.stringify(records,null,2));
console.log('Pages',records.length,'issues',records.filter(x=>x.issues.length).length,'placeholders',records.filter(x=>x.placeholders).map(x=>x.path));
console.log(JSON.stringify(records.filter(x=>x.issues.length).slice(0,3).map(x=>[x.path,x.issues])).slice(0,1600));
