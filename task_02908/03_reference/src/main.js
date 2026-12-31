import {River} from './particles.js'
import {setup} from './render.js'
const $=s=>document.querySelector(s),svg=$('svg'),draw=setup(svg)
const fields=[['wind','风力',0,160,''],['angle','风向',-180,180,'°'],['lift','浮力',-60,80,''],['rate','发射率',0,300,' / 秒'],['life','寿命',1,10,' 秒']]
let sim,ptr,last
const mark=(s,i,fn)=>document.querySelectorAll(s+' button').forEach((b,j)=>{
 b.setAttribute('aria-pressed',j===i);b.onclick=()=>fn(j)
})
function speed(i){sim.speed=[.5,1,2][i];mark('#speeds',i,speed)}
function paint(){
 draw(sim);$('#count').value=sim.count;$('#steps').value=sim.steps
}
function start(m,custom=false){
 const seed=Math.max(0,Math.min(999999,Math.floor(Number($('#seed').value)||0)))
 $('#seed').value=seed
 const paused=sim?.paused??false,rate=custom?sim.speed:1
 sim=new River(m,seed,custom?sim.cfg:{})
 sim.paused=paused;ptr=null;last=undefined
 mark('nav',m,start);speed([.5,1,2].indexOf(rate))
 $('#controls').innerHTML=''
 for(const [key,title,min,max,unit] of fields){
  $('#controls').insertAdjacentHTML('beforeend',`<label for="${key}">${title}<output id="v${key}"></output></label><input id="${key}" type="range" min="${min}" max="${max}" value="${sim.cfg[key]}">`)
  const input=$('#'+key)
  input.oninput=()=>{$('#v'+key).value=input.value+unit;sim.cfg[key]=+input.value}
  input.oninput()
 }
 $('#legend').innerHTML=sim.cfg.colors.map(c=>'<i style="background:'+c+'"></i>').join('')
 paint()
}
$('#seed').onchange=()=>start(sim.mode,true)
$('#pause').onclick=()=>{sim.paused=!sim.paused;last=undefined;$('#pause').textContent=sim.paused?'▶　继续':'Ⅱ　暂停';$('#live').style.color=sim.paused?'#f4ba73':''}
$('#reset').onclick=()=>start(sim.mode)
function target(e){
 const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse())
 ptr={x:p.x,y:p.y,repel:e.shiftKey}
}
svg.onpointerdown=e=>{svg.setPointerCapture(e.pointerId);target(e)}
svg.onpointermove=e=>{if(svg.hasPointerCapture(e.pointerId))target(e)}
svg.onlostpointercapture=svg.onpointercancel=svg.onpointerup=()=>{ptr=null}
function update(t){
 if(!sim.paused){sim.advance(last===undefined?0:Math.min(.25,(t-last)/1000),ptr);paint()}
 last=t;requestAnimationFrame(update)
}
start(0);requestAnimationFrame(update)
