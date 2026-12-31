import {writeFileSync} from 'node:fs'
import {presets,mulberry32} from '../03_reference/src/particles.js'
const save=(file,s)=>writeFileSync(new URL(file,import.meta.url),s+'\n')
const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const label=(x,y,t,size=20)=>`<text x="${x}" y="${y}" fill="#ffe6bd" font-family="sans-serif" font-size="${size}">${t}</text>`
const rect=(x,y,w,h,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="${c}"/>`
const dot=(x,y,s,c)=>`<circle cx="${x}" cy="${y}" r="${s}" fill="${c}"/>`
const plate=(file,title,content)=>save(file+'.svg',`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 460">${rect(0,0,1080,460,'#0c172a')}${label(38,54,title,28)}${content}</svg>`)
let rand=mulberry32(808)
plate('01_scenes','01   /   上元河岸 · 三景构图',repeat(3,i=>{
 const x=38+i*340
 return rect(x,92,322,255,'#293967')+dot(x+230,145,25,'#ffeac8')+rect(x,302,322,45,'#152441')+
 repeat(5,j=>rect(x+25+60*j,298+rand()*24,12,15,'#ffaf58'))+repeat(140,n=>{
  let a=rand()*6.28,t=rand(),u=x+26+n%5*60,v=300-t*163
  if(i===2){u=x+95+n%2*125+Math.cos(a)*t*81;v=195+n%2*37+Math.sin(a)*t*74}
  else u+=i===1?(t-.5)*94*(n%5===0?.35:1):rand()*25
  return dot(u,v,1+rand(),presets[i].colors[n%5])
 })+label(x,398,['河灯初上 · 上升','风起灯河 · 斜向','烟火大会 · 放射'][i])
}))
plate('02_panel','02   /   桌面布局 · 左画面，右参数',rect(40,90,660,290,'#1a2f50')+label(271,240,'拖动生成涡旋',24)+label(40,415,'粒子数       逻辑步数                               五色图例')+repeat(5,i=>label(737,120+48*i,['风力','风向','浮力','发射率','寿命'][i])+rect(827,108+48*i,181,4,'#657894')+dot(846+34*i,110+48*i,7,'#ffb968'))+label(737,363,'种子       0.5×    1×    2×')+label(737,415,'暂停 / 继续           重置'))
plate('03_life','03   /   单粒子生命周期 · 固定逻辑步长',repeat(4,i=>label(60+254*i,319,['发射','受力与位移','衰减','回收复用'][i])+dot(97+254*i,220,[6,20,11,3][i],['#ff8b44','#fff0bd','#da8053','#435579'][i])+(i<3?`<path d="M${142+i*254} 220h148l-12 -9m12 9l-12 9" stroke="#b9cee3" fill="none"/>`:''))+label(60,402,'满池时复用最早发射的槽位。单次逻辑推进 1/60 秒，绘制复用 SVG 路径。'))
save('palette.json',JSON.stringify({night:'#08122c',water:'#142542',particleColors:presets.map(p=>p.colors)},null,2))
