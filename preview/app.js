const titles= ['AI 越强，普通人就越自由吗？', '比失业更值得担心的事', '当答案唾手可得，为什么还要学习？', 'AI 时代，什么能力会越来越值钱？', '有些东西，晚一点学反而更好', '效率提高五倍，然后呢？'] , intro= ['同样能使用一个模型，为什么有人得到便利，有人获得定价权？', '岗位还在，工作也没变少。下一次谈薪时，谁更有底气？', '如果两个相反的答案都很有说服力，你凭什么选一个？', '从提出问题到分享收益，看看专业能力在何处发挥作用。', '换一个平台，今天花时间学的东西还能带走多少？', '当一天的工作只需要九十六分钟，剩下的时间由谁安排？']
const root=document.documentElement,$=q=>document.querySelector(q)
try{root.classList.toggle('light',localStorage.getItem('cooktheme2')==='light')}catch{}
$('#theme').onclick=()=>{root.classList.toggle('light');try{localStorage.setItem('cooktheme2',root.className)}catch{};paint()}
function progress(){root.style.setProperty('--progress',100*scrollY/Math.max(1,root.scrollHeight-innerHeight)+'%')}
addEventListener('scroll',progress);progress()
function paint(){if($('canvas'))draw(performance.now())}
if($('#list')){
titles.forEach((t,i)=>$('#list').insertAdjacentHTML('beforeend','<a class="entry" href="0'+(i+1)+'.html"><span class="num">0'+(i+1)+'</span><div>'+t+'<small>'+intro[i]+'</small></div>↗</a>'))
;['半年后依然有用','换平台也能使用','下次能节省时间','可跨领域应用','AI 越强越有用'].forEach(t=>$('#skills').insertAdjacentHTML('beforeend','<label>'+t+'<input type="range" min="1" max="5" value="3"><output></output></label>'))
function update(){
let [e,w,...a]=[...document.querySelectorAll('input')].map((x,i)=>{x.parentElement.querySelector('output').value=x.value+(i<2?' 倍':'');return +x.value})
let hours=8*w/e,score=a.reduce((x,y)=>x+y)
$('.bar div').style.width=Math.min(100,hours/8*100)+'%'
$('.bar div').style.background=hours>8?'var(--sun)':'var(--blue)'
$('#result').textContent='需 '+hours.toFixed(1)+' 小时，'+(hours===8?'工时不变':(hours<8?'节省 ':'增加 ')+Math.abs(8-hours).toFixed(1)+' 小时')
$('#advice').textContent=score+' / 25　'+(score>=21?'长期积累':score>=16?'提前学习':score>=11?'按需学习':'先观望')
}
$('#lab').oninput=update;update()
}
const c=$('canvas'),motion=matchMedia('(prefers-reduced-motion: reduce)')
let tilt=0
function draw(t){
const ctx=c.getContext('2d'),w=c.clientWidth,h=c.clientHeight,d=Math.min(2,devicePixelRatio),s=Math.min(w,h)/540
if(c.width!==Math.round(w*d)||c.height!==Math.round(h*d)){c.width=Math.round(w*d);c.height=Math.round(h*d)}
ctx.setTransform(d,0,0,d,0,0);ctx.clearRect(0,0,w,h);ctx.translate(w/2,h*.48);ctx.scale(s,s)
const {sin,cos,PI}=Math,phase=motion.matches?0:t*.00035
ctx.rotate(-.56+tilt)
const palette=getComputedStyle(root),cyan=palette.getPropertyValue('--blue').trim(),violet=palette.getPropertyValue('--sun').trim()
const gradient=ctx.createLinearGradient(-215,-130,210,140)
gradient.addColorStop(0,violet);gradient.addColorStop(.48,'#418cff');gradient.addColorStop(.82,cyan);gradient.addColorStop(1,violet)
ctx.strokeStyle=gradient;ctx.shadowBlur=0
ctx.save();ctx.fillStyle=cyan
for(let i=0;i<155;i++){
 const a=i*2.4+phase*.08,r=175+78*sin(i*7.3)
 ctx.globalAlpha=.44+.33*cos(i*12+phase*3);ctx.fillRect(r*cos(a),r*sin(a),i%9?1:2,i%9?1:2)
}
ctx.restore()
ctx.globalAlpha=.32;ctx.lineWidth=.8;ctx.beginPath();ctx.ellipse(0,0,272,90,0,0,PI*2);ctx.stroke()
for(let j=0;j<158;j++){
 const u=j*PI/79,r=151+14*cos(3*u+phase),b=78+23*cos(u*3+phase),k=.64+.06*sin(phase)
 ctx.beginPath()
 for(let i=0;i<=76;i++){
 const v=i*PI/38,R=r+b*cos(v)
 ctx.lineTo(R*cos(u),R*sin(u)*k+b*sin(v)*.8+37*cos(2*u-phase))
 }
 ctx.globalAlpha=.39+.22*sin(u);ctx.lineWidth=1.1;ctx.stroke()
}
ctx.globalAlpha=1;ctx.fillStyle=cyan;ctx.shadowColor=cyan;ctx.shadowBlur=16;ctx.beginPath();ctx.arc(272*cos(.42+.12*sin(phase)),90*sin(.42+.12*sin(phase)),6,0,PI*2);ctx.fill();ctx.shadowBlur=0
}
if(c){
c.onpointermove=e=>{if(!motion.matches)tilt=(e.offsetX/c.clientWidth-.5)*.22}
let prev=-100
function animate(t){if(t-prev>45&&c.getBoundingClientRect().bottom>0){draw(t);prev=t}if(!motion.matches)requestAnimationFrame(animate)}
motion.onchange=()=>{if(motion.matches)paint();else requestAnimationFrame(animate)}
addEventListener('resize',paint);requestAnimationFrame(animate)
}
