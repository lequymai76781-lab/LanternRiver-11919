import {lamps,mulberry32} from './particles.js'
const times=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
export function landscape(){
 const r=mulberry32(818),pill=(x,y,w,h,col)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+col+'"/>'
 const mountains=(base,H,color)=>'<path fill="'+color+'" d="M-10 460 '+times(105,i=>'L'+(i*10-10)+' '+(base-H*(.54+.26*Math.sin(i*.19)+.12*Math.cos(i*.51)+.1*r())*Math.min(1,Math.abs(i-53)/30)))+'V460Z"/>'
 const lamp=([x,y,s])=>`<g transform="translate(${x} ${y}) scale(${s})">
 <ellipse cy="18" rx="64" ry="60" fill="url(#aura)"/>
 <path d="M-38 4Q0 11 38 4M-20 10Q0 14 20 10M-14 18h25m-22 7H6m-14 9H4m-9 12h10" fill="none" stroke="#ffa247" stroke-width="2" opacity=".67"/>
 <path d="M-26 -14L-6 -8L0 -21L9 -8L26 -15L16 0Q0 8 -16 0Z" fill="#e34b2d"/>
 <path d="M-13 -34L0 -39L13 -34L10 -6L-10 -6Z" fill="url(#paper)" stroke="#ffd58b"/>
 <path d="M-13 -34L0 -30L13 -34M0 -30V-6" stroke="#fffa9b" fill="none"/>
 <path d="M-20 -8L0 -3L20 -8L13 0H-13Z" fill="#ffac36"/>
 <circle cy="-20" r="51" fill="url(#aura)"/></g>`
 const house=(x,y,s,levels)=>`<g transform="translate(${x} ${y}) scale(${s})">${times(levels,i=>`<g transform="translate(0 ${-i*26}) scale(${1-i*.06} 1)">
 ${pill(-19,-22,38,24,'#101e37')}${times(5,j=>pill(-15+j*7,-16,4,8,r()<.6?'#ffc071':'#945747'))}
 <path d="M-36 -27Q-20 -19 0 -41Q20 -19 36 -27L24 -19H-24Z" fill="#101932" stroke="#76465a" stroke-width=".8"/>
 <path d="M-29 -22Q0 -16 29 -22" fill="none" stroke="#ed8746" stroke-dasharray="2 3" stroke-width="2"/></g>`).toString()}
 <path d="M0 ${-26*levels-9}v-19" stroke="#0b1631" stroke-width="2"/></g>`
 return `<defs>
 <linearGradient id="night" x2="0" y2="1"><stop stop-color="#08122c"/><stop offset=".47" stop-color="#273363"/><stop offset=".74" stop-color="#aa5e65"/><stop offset="1" stop-color="#fc9751"/></linearGradient>
 <linearGradient id="water" x2="0" y2="1"><stop stop-color="#333460"/><stop offset=".5" stop-color="#142542"/><stop offset="1" stop-color="#070f24"/></linearGradient>
 <radialGradient id="aura"><stop stop-color="#fff495" stop-opacity=".87"/><stop offset=".24" stop-color="#ff9733" stop-opacity=".41"/><stop offset="1" stop-color="#ff4500" stop-opacity="0"/></radialGradient>
 <radialGradient id="paper"><stop stop-color="#ffffbb"/><stop offset="1" stop-color="#ff8825"/></radialGradient>
 <radialGradient id="mist"><stop stop-color="#ffdabe" stop-opacity=".62"/><stop offset="1" stop-color="#ff8f65" stop-opacity="0"/></radialGradient>
 <filter id="soft" x="-10%" y="-15%" width="120%" height="130%"><feGaussianBlur stdDeviation="4"/></filter>
 </defs>
 ${pill(0,0,1000,451,'url(#night)')}
 <circle cx="677" cy="164" r="255" fill="url(#mist)"/>
 <circle cx="677" cy="164" r="55" fill="#fff1cb"/>
 <path stroke="#fff2cc" opacity=".6" d="${times(186,()=>`M${r()*1000} ${r()*306}h${.5+r()*1.5}`)}"/>
 <path stroke="#ffd0ae" stroke-width="1.5" opacity=".18" d="${times(45,()=>`M${r()*960} ${168+r()*169}h${r()*130}`)}"/>
 ${mountains(385,192,'#535078')}${mountains(412,142,'#333659')}${mountains(427,95,'#202746')}
 ${pill(0,435,1000,215,'url(#water)')}
 ${times(21,i=>house(i*50,436,.46+r()*.55,1+Math.floor(r()*2)))}
 ${house(140,418,.98,6)}${house(906,423,.95,4)}
 <path d="M-5 380Q191 438 344 430T671 419T1005 399V452H-5Z" fill="#0d1830"/>
 <path d="M-5 450V385Q90 418 180 382Q327 312 483 398Q520 419 610 419V450H421C409 346 236 346 212 450Z" fill="#111931"/>
 <path d="M-5 385Q90 418 180 382Q327 312 483 398Q520 419 610 419" stroke="#ffbc72" stroke-width="3" stroke-dasharray="3 6" fill="none"/>
 <path d="M212 449C236 346 409 346 421 449" stroke="#c2754f" stroke-width="3" fill="none"/>
 <path d="${times(630,()=>`M${r()*1000} ${445+r()*205}h${r()*36}`)}" stroke="#a2b4f6" opacity=".21"/>
 <path d="${times(120,()=>{let y=r()*175;return `M${660+(r()-.5)*(50+y*.55)} ${443+y}h${4+r()*35}`})}" stroke="#ffbf81" opacity=".44" stroke-width="1.4"/>
 ${lamps.map(lamp).join('')}`
}
export function setup(svg){
 svg.innerHTML=landscape()+'<g id="particles">'+'<g id="halo" filter="url(#soft)" opacity=".78" stroke-width="7">'+times(5,()=>'<path/>')+'</g>'+times(5,i=>`<g>${times(6,k=>`<path stroke-width="${[1,2,3.5][k%3]}" opacity="${k<3?.41:1}"/>`)}</g>`)+'</g>'
 const [halo,...groups]=svg.querySelectorAll('#particles g')
 return sim=>{
  const buckets=groups.map(()=>Array(7).fill(''))
  for(const p of sim.pool){
   if(!p.live||p.y<0||p.y>644||p.x<0||p.x>1000)continue
   const a=p.age/p.life,dx=sim.mode?p.vx*.085:.12,dy=sim.mode?p.vy*.085:0
   const b=buckets[p.color],segment='M'+p.x.toFixed(1)+' '+p.y.toFixed(1)+'l'+(-dx).toFixed(1)+' '+(-dy).toFixed(1)
   b[(a>.73?1:4)+(p.size>1.8?2:p.size>1?1:0)]+=segment
   if(p.size>1.3&&a<.83)b[0]+=segment
   if(!sim.mode&&p.y>302)b[1]+='M'+p.x.toFixed(1)+' '+(902-p.y).toFixed(1)+'h3'
  }
  groups.forEach((g,i)=>{
   g.setAttribute('stroke',sim.cfg.colors[i])
   halo.children[i].setAttribute('stroke',sim.cfg.colors[i]);halo.children[i].setAttribute('d',buckets[i][0])
   for(let k=0;k<6;k++)g.children[k].setAttribute('d',buckets[i][k+1])
  })
 }
}
