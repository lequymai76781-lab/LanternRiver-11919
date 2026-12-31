import test from 'node:test'
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {River,force} from '../03_reference/src/particles.js'
function digest(m,s){
 const sim=new River(m,s)
 for(let n=0;n<600;n++)sim.step(n<180?{x:350,y:440}:null)
 const h=createHash('sha256').update(JSON.stringify(sim.pool)).digest('hex')
 console.log('mode',m,'seed',s,'step',sim.steps,h);return h
}
for(const [m,n] of [360,540,720].entries()){
 test('initial '+n,()=>assert.equal(new River(m).count,n))
 test('seed replay '+m,()=>{const h=digest(m,2908);assert.equal(h,digest(m,2908));assert.notEqual(h,digest(m,99))})
}
test('lifespan',()=>{
 const s=new River(0,1,{life:1,rate:0,count:0}),p=s.spawn()
 s.advance(59/60);assert.equal(s.count,1);s.step();assert.equal(s.count,0);assert.equal(p.live,false)
})
test('recycle oldest',()=>{
 const s=new River(0,1,{count:900}),first=s.pool[0]
 assert.equal(s.spawn(),first);assert.equal(first.id,900)
 s.cfg.rate=300;s.cfg.life=10;s.advance(5);assert.equal(s.pool.length,900);assert.equal(s.count,900)
})
test('vortex',()=>{
 let [x,y]=force(50,0,{x:0,y:0});assert.ok(x<0&&y>0)
 let [u,v]=force(50,0,{x:0,y:0,repel:true});assert.ok(u>0&&v>0)
 assert.deepEqual(force(300,0,{x:0,y:0}),[0,0])
})
test('wind and lift',()=>{
 const vector=(angle,lift=70)=>{const s=new River(0,1,{angle,lift,wind:120,count:0});const p=s.spawn();p.vx=p.vy=0;s.step();return p}
 assert.ok(vector(0).vx>0);assert.ok(vector(180).vx<0);assert.ok(vector(0).vy<0);assert.ok(vector(90).vy<0);assert.ok(vector(-90).vy>0)
})
test('clock',()=>{
 const s=new River();s.paused=true;s.advance(3);assert.equal(s.steps,0);s.paused=false
 for(const k of [.5,1,2]){const n=s.steps;s.speed=k;s.advance(1);assert.equal(s.steps-n,60*k)}
})
