import {test,expect} from 'playwright/test'
import fs from 'node:fs'
test('offline interaction, clocks, SVG and presets',async({page,browser})=>{
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
 page.on('response',r=>{if(!r.ok())errors.push(r.status()+r.url())})
 await page.route('**/*',route=>{if(!route.request().url().startsWith('http://127.0.0.1:8921/')){errors.push('external request');return route.abort()}return route.continue()})
 await page.goto('/');const read=id=>page.locator('#'+id).textContent(),data=()=>page.locator('svg').innerHTML()
 console.log('Chromium',browser.version())
 await page.click('#pause')
 const nodes=await page.locator('svg *').count()
 expect(nodes).toBeLessThan(900)
 const palettes=new Set()
 for(const [i,n] of [360,540,720].entries()){
  await page.locator('nav button').nth(i).click()
  expect(+await read('count')).toBe(n)
  palettes.add(await page.locator('#particles g:not(#halo)').first().getAttribute('stroke'))
  console.log('preset',i,'initial',n,'SVG nodes',nodes)
  const a=await data();await page.waitForTimeout(100);expect(await data()===a).toBeTruthy()
  await page.screenshot({path:'evidence/scene'+i+'.png'})
  await page.click('#pause');await page.waitForFunction(()=>+document.querySelector('#steps').value>18)
  await page.click('#pause');expect(await data()!==a).toBeTruthy()
  expect(await page.locator('svg *').count()).toBe(nodes)
 }
 expect(palettes.size).toBe(3)
 await page.locator('nav button').first().click()
 const init=await data()
 await page.fill('#seed','823');await page.press('#seed','Enter');expect(await data()!==init).toBeTruthy()
 await page.fill('#seed','2908');await page.press('#seed','Enter');expect(await data()===init).toBeTruthy()
 for(const id of ['wind','angle','lift','rate','life']){
  const v=await read('v'+id);await page.press('#'+id,'ArrowRight');expect(await read('v'+id)).not.toBe(v)
 }
 await page.click('#reset');expect(await data()===init).toBeTruthy()
 await page.click('#pause')
 const perf=await page.evaluate(()=>new Promise(done=>{
  const get=()=>+document.querySelector('#steps').value
  const t=performance.now(),s=get();let frames=0
  function tick(){frames++;const ms=performance.now()-t;if(ms<5000)return requestAnimationFrame(tick);done({ms,steps:get()-s,fps:frames*1000/ms})}requestAnimationFrame(tick)
 }))
 console.log(perf);expect(perf.steps).toBeGreaterThanOrEqual(285);expect(perf.steps).toBeLessThanOrEqual(315);expect(perf.fps).toBeGreaterThanOrEqual(20)
 for(const [i,k] of [[0,.5],[2,2]]){
  await page.locator('#speeds button').nth(i).click()
  const hz=await page.evaluate(async()=>{const e=document.querySelector('#steps'),s=+e.value,t=performance.now();await new Promise(r=>setTimeout(r,850));return (e.value-s)*1000/(performance.now()-t)})
  console.log('speed',k,hz);expect(Math.abs(hz-60*k)).toBeLessThan(12)
 }
 await page.click('#pause')
 await page.addInitScript(()=>{
   let cb
   window.requestAnimationFrame=f=>{cb=f}
   window.advanceTest=()=>{for(let i=0;i<=30;i++)cb(1000+i*1000/60)}
  })
 await page.reload()
 await page.click('#pause')
 async function run(drag){
  await page.click('#reset');const rect=await page.locator('svg').boundingBox()
  await page.mouse.move(rect.x+rect.width*.38,rect.y+rect.height*.73)
  await page.click('#pause')
  if(drag){await page.mouse.move(rect.x+rect.width*.38,rect.y+rect.height*.73);await page.mouse.down();await page.mouse.move(rect.x+rect.width*.44,rect.y+rect.height*.69)}
  await page.evaluate(()=>window.advanceTest())
  if(drag)await page.mouse.up()
  await page.click('#pause')
  return [+await read('steps'),await data()]
 }
 const a=await run(false),b=await run(true);console.log('pointer steps',a[0],b[0]);expect(a[0]).toBe(30);expect(b[0]).toBe(30);expect(a[1]!==b[1]).toBeTruthy()
 expect(errors).toEqual([]);fs.writeFileSync('evidence/console_clean.txt','Browser errors, console errors, HTTP errors and non-local requests: '+JSON.stringify(errors)+'\n')
})
