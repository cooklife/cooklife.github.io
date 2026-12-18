const stories=[
['一寸地都不收','西汉 · 长安','把一座王国变成许多块小封地。','你是汉武帝身边的谋士。诸侯王的地盘太大，硬夺又怕引发叛乱。主父偃带来一个主意，让更多子弟也分到土地。','推恩令','汉武帝采纳主父偃的建议，实行推恩令。王国的封地逐渐分割，诸侯王势力被削弱，中央加强了对地方的控制。',11],
['暴雨来临之前','史前 · 河姆渡','搭一间屋子，让稻谷躲过大雨。','你在河边收了一袋稻谷。云越来越低，先试着把地板架高，再让雨落下来。也可以先下雨，看看会发生什么。','干栏式房屋','河姆渡人生活在长江下游，种植水稻。干栏式房屋把居住面抬高，适应当地湿润的环境。半坡人则生活在黄河流域，种粟，住半地穴式房屋。',1],
['六国的集市','秦朝 · 咸阳','开一次市，亲眼看交易卡在哪儿。','天下统一了，集市里却吵成一片。有人掏出异国的钱，有人带着不同的尺子，还有人看不懂契约。试着颁布几道新令，顺序由你定。','巩固统一','秦朝统一货币、度量衡和文字，方便各地经济文化交流与政令推行。问题来自哪里，措施就要答到哪里。',8],
['丝路夜行','西汉 · 长安以西','跟着驼队走一趟，收集沿途见闻。','你接过一卷来自长安的丝绸。沿途会有人接手货物，你可以随时回头查看前一站。试试走到最西端，再从记忆里画出路线。','丝绸之路','张骞两次出使西域，为丝绸之路的开通奠定基础。丝路促进东西方贸易和文化交流。公元前60年设置西域都护府，标志着西域正式归属中央政权。',13]]
let scene=0,turn=0,lots=[],rain=false,level=0,policy=0,stopAt=0
const svg=(body,bg='#213d4b')=>'<svg class="view" viewBox="0 0 360 194" style="background:'+bg+'" aria-hidden="true">'+body+'</svg>'
const label=(x,y,t,size=13,col='#ffedc4')=>'<text x="'+x+'" y="'+y+'" font-size="'+size+'" fill="'+col+'" text-anchor="middle">'+t+'</text>'
const sky='<circle cx="275" cy="62" r="37" fill="#fbd28d"/><path d="M0 120L68 57 115 97 183 43 254 100 323 64 360 84V194H0" fill="#55717a"/><path d="M0 89L94 137 145 98 192 118 295 79 360 115V194H0" fill="#345460"/>'
function enter(i){scene=i;turn=level=policy=stopAt=0;lots=[{x:0,y:0,w:320,h:128}];rain=false;tab=0
let [t,where,,intro]=stories[i]
render('<div class="row">'+btn('‹ 返回','go(0)','light')+'<small>情境模拟　'+num(i)+' / 04</small></div><section class="card"><span class="tag">'+where+'</span><h2 style="margin-top:6px">'+t+'</h2><p>'+intro+'</p><div id="stage"></div></section><div id="ending"></div>');paint()}
function endcard(){let [,,,,topic,ex,i]=stories[scene];return '<section class="card"><span class="tag">把故事带回考场</span><h2 style="margin-top:5px">'+topic+'</h2><p>'+ex+'</p><p class="muted">'+['试着讲给别人听，为什么得到封地的人越多，最大的诸侯王反而可能越弱？','画两座不同的房子，在房子下面写出当地种的粮食。','如果题目只问经济措施，哪两项可以写？','遮住地图，说出从长安到欧洲的五段路线。'][scene]+'</p>'+btn('下一幕 · '+stories[(scene+1)%4][0],'enter('+(scene+1)%4+')','primary wide')+btn('练一练本课','start(C['+i+'].qs,0)','wide')+'</section>'}
function divide(j){let a=lots[j];if(!a||a.w*a.h<=5120)return
let horiz=a.w/320>=a.h/128,b={...a}
if(horiz){a.w/=2;b.w=a.w;b.x+=a.w}else{a.h/=2;b.h=a.h;b.y+=a.h}
lots.splice(j+1,0,b);turn++;paint()}
function paint(){
 let content='',msg='',buttons='',finished=false,tip=''
 if(scene===0){
 let mx=Math.max(...lots.map(a=>a.w*a.h))*100/40960
 content='<div class="lands">'+lots.map(({x,y,w,h},j)=>'<button style="left:'+x/3.2+'%;top:'+y/1.28+'%;width:'+w/3.2+'%;height:'+h/1.28+'%;background:'+['#276c65','#ad5a3f','#446282','#855a66','#967036','#326779','#5b6b46','#80554b'][j]+'" onclick="divide('+j+')" '+(w*h<=5120?'disabled':'')+'>'+100*w*h/40960+'%</button>').join('')+'</div><div class="row"><b>共 '+lots.length+' 块</b><b>最大一块 '+mx+'%</b></div>'
 msg=!turn?'点地图上的封地，把它平分给两个子弟。':mx===50?'还有人握着一半的土地。试着点面积最大的那一块。':mx===25?'最大的一块只剩四分之一。还可以继续分，看看总面积会变吗？':'总面积仍是原来的 100%，现在每个人只掌握八分之一。'
 finished=mx<=25;buttons=btn('重新分一次','enter(0)','light');tip='演示只模拟封地大小，实际分封不一定均分。每块最小可分至 12.5%。'
 }else if(scene===1){
 let y=160-level*25,wet=rain&&level<2
 content=svg(sky+'<rect y="160" width="360" height="34" fill="#97774d"/>'+[80,137,223,280].map(x=>'<rect x="'+x+'" y="'+y+'" width="8" height="'+(178-y)+'" fill="#d6a661"/>').join('')+'<g transform="translate(0 '+y+')"><rect x="85" y="-50" width="198" height="50" fill="#dcb16a"/><path fill="#754530" d="M54 -47L180 -94 310 -47Z"/><path stroke="#ffe09a" stroke-width="7" d="M67 0H296"/><rect x="111" y="-40" width="41" height="37" fill="#77432b"/><ellipse cx="224" cy="-22" rx="23" ry="20" fill="#fff0c1"/>'+label(224,-17,'稻',15,'#77432b')+'</g>'+(rain?'<rect y="129" width="360" height="65" fill="#4ab2ca" opacity=".75"/>'+Array.from({length:40},(_,i)=>'<path class="rain" stroke="#dcebf2" d="M'+(i*47%360)+' '+(i*31%127)+'l-4 13"/>').join(''):''))
 msg=!rain?'地板高度 '+level+' 格。现在可以试一场暴雨。':wet?'水已经漫过地板，快抬高屋子！':'水从屋子底下流过去了，稻谷还是干的。'
 buttons=(level<3?btn('抬高一格','level++;paint()','primary'):'')+(level?btn('降低一格','level--;paint()','light'):'')+btn(rain?'雨停':'下暴雨','rain=!rain;paint()','light');finished=rain&&!wet;tip='模拟水位和房屋高度只用于比较。'
 }else if(scene===2){
 content=svg(sky+['钱币','尺斗秤','文字'].map((t,i)=>{let x=i*112+68,ok=policy&(1<<i);return '<g transform="translate('+x+' 0)"><rect x="-46" y="63" width="92" height="97" fill="#f7d598"/><path d="M-54 71L-33 45H33L54 71Z" fill="'+(ok?'#20977b':'#bd6244')+'"/>'+label(0,101,t,18,'#283c45')+label(0,137,ok?'已通行':'等候中',14,ok?'#17635f':'#9f3423')+'</g>'}).join(''))
 msg=policy===7?'三处都通了。钱、尺、字分别解决了不同的麻烦。':'点一道新令，看看哪家摊位能开张。'
 buttons=['统一货币','统一度量衡','统一文字'].map((t,i)=>btn((policy&(1<<i)?'✓ ':'')+t,'policy^='+ (1<<i)+';paint()',policy&(1<<i)?'primary':'light')).join('')
 tip=['圆形方孔半两钱让交易有共同的货币。','同一把尺、同一种量器和衡器，买卖双方才有共同标准。','小篆让各地书写有共同规范。'].filter((_,i)=>policy&(1<<i)).join(' ');finished=policy===7
 }else{
 let xs=[314,247,178,108,40],ys=[140,110,128,94,129],names=['长安','河西走廊','西域','中亚西亚','欧洲']
 content=svg(sky+'<path d="M360 166Q217 88 0 148V194H360" fill="#89694c"/><polyline points="'+xs.map((x,i)=>x+','+ys[i]).join(' ')+'" fill="none" stroke="#ffdda0" stroke-dasharray="4 4"/>'+xs.map((x,i)=>'<circle cx="'+x+'" cy="'+ys[i]+'" r="'+(i==stopAt?9:4)+'" fill="'+(i<=stopAt?'#ffcd75':'white')+'"/>'+label(x,ys[i]+27,names[i])).join('')+'<g transform="translate('+xs[stopAt]+' '+(ys[stopAt]-16)+')"><path d="M-12 -7L-18 -25H-25V-31H-13L-7 -17Q-2 -29 4 -18Q11 -28 16 -14L15 0H11L9 -9H-6L-8 0H-12Z" fill="#ffdc97"/></g>'+label(39,24,'西 ←')+label(320,24,'→ 东'))
 msg=names[stopAt]+' · '+['先从都城出发，驼队要往西走。','穿过狭长的通道，驼队向绿洲前行。','在这里换一支商队。张骞出使曾让汉朝和西域增进了解。','丝绸经商人辗转传递，沿途也交流技艺和文化。','一卷丝绸跨越千山万水。沿原路返回，试着倒过来说出各站。'][stopAt]
 buttons=(stopAt<4?btn('← 向西一站','stopAt++;paint()','primary'):'')+(stopAt?btn('向东一站 →','stopAt--;paint()','light'):'');tip='陆路主线示意，实际有多条路线。';finished=stopAt===4
 }
 $('#stage').innerHTML=content+'<p class="message">'+msg+'</p><div class="chips">'+buttons+'</div><small style="display:block;margin-top:12px">'+tip+'</small>'+(finished?btn('揭开历史档案 ↓',"document.querySelector('#ending').scrollIntoView({behavior:'smooth'})",'wide light'):'')
 if(finished){S.seen={...S.seen,[scene]:true};save()}
 $('#ending').innerHTML=finished?endcard():''
}
function home(){let i=[0,1,2,3].find(j=>!S.seen?.[j])??0
render('<section class="hero">'+$('#art').innerHTML+'<small>历史实验室　/　'+num(i)+'</small><h1>'+stories[i][0]+'</h1><p>'+stories[i][2]+'</p>'+btn('进入故事 →','enter('+i+')')+'</section><div class="row"><h2>换个时空</h2><small>自由探索 · 不计分</small></div><div class="grid">'+stories.map(([t,w,s],j)=>tile(j,t,'<span class="tag">'+w+'</span><br>'+s,'enter('+j+')')).join('')+'</div><h2>考前练习</h2>'+(S.pending?btn('继续上次练习 · 剩 '+S.pending.ids.length+' 题 →','resume()','wide light'):'')+'<div class="grid">'+tile(0,done()?'今日练习':'8 题摸底','到期复习 '+due().length+' 题','start(pack(),2)')+tile(1,'闭卷回忆','先说答案，再看要点','start(pick(),1)')+tile(2,'给 AI 纠错','改正错误展签','start(shuffle(fixes).slice(0,5),3)')+tile(3,'材料与表达','写下来，再对照','essay()')+'</div><h2>四段历史</h2>'+units.map((t,i)=>{let a=Q.filter(x=>unit(x.i)==i);return btn('<b>'+num(i)+'</b><span>'+t+bar(done(a),a.length)+'</span><small>'+done(a)+' / '+a.length+' 已练</small>','map('+i+')','item')}).join('')+plan())}
go(0)
