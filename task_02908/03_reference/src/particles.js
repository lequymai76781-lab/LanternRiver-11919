export const presets=[
 {count:360,wind:12,angle:0,lift:10,rate:72,life:5,colors:['#ffd276','#ff9842','#fff7cd','#ff643c','#ffe5a1']},
 {count:540,wind:82,angle:18,lift:6,rate:108,life:5,colors:['#6af8ed','#a2dbff','#e0fffa','#74abff','#ffcb80']},
 {count:720,wind:8,angle:0,lift:-45,rate:180,life:4,colors:['#ff6189','#ffc655','#c4a3ff','#7bfff1','#fff6dc']}
]
export const lamps=[[105,510,1],[275,468,.63],[384,554,1.52],[540,495,.89],[723,572,1.24],[850,486,.68],[944,532,.99],[650,462,.48]]
export function mulberry32(seed){
 return ()=>{let t=seed=seed+0x6D2B79F5|0;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return ((t^t>>>14)>>>0)/4294967296}
}
export function force(x,y,pointer){
 if(!pointer)return [0,0]
 const dx=x-pointer.x,dy=y-pointer.y,d=Math.hypot(dx,dy)||1,k=14*Math.max(0,1-d/230)**2,s=pointer.repel?1:-1
 if(!k)return [0,0]
 return [k*(s*dx-dy*2),k*(s*dy+dx*2)]
}
export class River {
 constructor(mode=0,seed=2908,params={}){
  this.mode=mode;this.seed=seed;this.cfg={...presets[mode],...params}
  this.random=mulberry32(seed);this.pool=Array.from({length:900},()=>({live:false}));this.cursor=0;this.serial=0
  this.steps=0;this.emission=0;this.remainder=0;this.paused=false;this.speed=1
  for(let i=0;i<this.cfg.count;i++)this.spawn(true)
 }
 get count(){return this.pool.reduce((n,p)=>n+Number(p.live),0)}
 spawn(initial=false){
  const r=this.random,c=this.cfg,m=this.mode
  let index=this.cursor
  for(let i=0;i<900&&this.pool[index].live;i++)index=(index+1)%900
  if(this.pool[index].live) index=this.pool.reduce((a,p,i)=>p.id<this.pool[a].id?i:a,0)
  this.cursor=(index+1)%900
  const p=this.pool[index],id=this.serial++,a=r()*Math.PI*2,life=Math.round(c.life*60)
  let [x,y,size]=lamps[Math.floor(r()*lamps.length)]
  y-=34*size
  let vx=(r()-.5)*48,vy=-22-r()*72
  const burst=Math.floor(id/90),age=initial?(m===2?Math.floor((burst+.35)*life/8):Math.floor(r()*life)):0
  if(m===2){
   const b=mulberry32(this.seed+burst*7919),v=34+r()*132
   x=120+b()*750;y=117+b()*165;vx=Math.cos(a)*v;vy=Math.sin(a)*v-24
  }
  const t=age/60
  if(initial){
   x+=vx*t+(m===1?75:5)*t;y+=vy*t+(m===2?22:-3)*t*t
   if(m===2)vy+=45*t
   if(m===1)vx+=70
  }
  Object.assign(p,{id,x,y,vx,vy,life,age,live:true,phase:a,color:m===2?burst%5:Math.floor(r()*5),size:r()**3*2+.65})
  return p
 }
 step(ptr){
  if(this.paused)return
  this.steps++
  const c=this.cfg,m=this.mode,A=c.angle*Math.PI/180,wx=c.wind*Math.cos(A),wy=-c.wind*Math.sin(A)
  for(const p of this.pool){
   if(!p.live)continue
   if(++p.age>=p.life){p.live=false;continue}
   const [fx,fy]=ptr?force(p.x,p.y,ptr):[0,0],wave=Math.sin(p.phase+p.age*.035+p.y*.018)
   p.vx+=(wx+wave*(m===1?48:13)+fx-p.vx*.24)/60
   p.vy+=(wy-c.lift+fy+wave*(m===1?31:3)-p.vy*.12)/60
   p.x+=p.vx/60;p.y+=p.vy/60
   if(m!==2)p.x=(p.x+1000)%1000
  }
  this.emission+=c.rate
  const batch=m===2?90:1
  while(this.emission>=60*batch){this.emission-=60*batch;for(let i=0;i<batch;i++)this.spawn()}
 }
 advance(dt,ptr){
  if(this.paused)return
  this.remainder+=dt*60*this.speed
  while(this.remainder>=1-1e-9){this.step(ptr);this.remainder--}
 }
}
