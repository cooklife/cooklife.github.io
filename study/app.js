const $=s=>document.querySelector(s),main=$('main'),C=[],Q=[],units=['史前时期','夏商周与春秋战国','秦汉大一统','三国两晋南北朝'],unit=i=>i<3?0:i<8?1:i<15?2:3
raw.trim().split('#').forEach((block,i)=>{
 let [head,...lines]=block.trim().split('\n'),[title,page,story]=head.split('|')
 C.push({title,page,story,qs:lines.map(line=>{let [qid,q,a,e]=line.split('|'),o=a.split('/'),x={id:qid,i,q,o,e,a:o[0]};Q.push(x);return x})})
})
const byId=Object.fromEntries(Q.map(x=>[x.id,x])),key='history-public-v1',day=()=>{let d=new Date;return Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000)},shuffle=a=>{a=a.slice();for(let j=a.length-1;j>0;j--){let k=Math.floor(Math.random()*(j+1));[a[k],a[j]]=[a[j],a[k]]}return a}
let S={r:{},log:{}},tab=0,session
function warning(){$('#warn').textContent='浏览器未能保存进度，请在「进度」中导出备份。'}
try{S=JSON.parse(localStorage.getItem(key))||S}catch{warning()}
function save(){try{localStorage.setItem(key,JSON.stringify(S))}catch{warning()}}
const rec=x=>S.r[x.id]||{},weak=()=>Q.filter(x=>rec(x).miss),due=()=>Q.filter(x=>rec(x).next<=day()),done=(a=Q)=>a.filter(x=>rec(x).tries).length,stable=x=>rec(x).level>=2&&rec(x).oral,bar=(a,b)=>'<div class="bar"><div style="width:'+100*a/b+'%"></div></div>',btn=(t,f,c='')=>'<button class="'+c+'" onclick="'+f+'">'+t+'</button>',num=i=>String(i+1).padStart(2,'0'),title=i=>i<15?'第 '+(i+1)+' 课':'专题 '+(i-14)
function render(html){$('nav').innerHTML=['探索','时间线','速记','错题 '+weak().length,'进度'].map((t,i)=>btn(t,'go('+i+')',tab==i?'on':'')).join('');main.innerHTML=html;scrollTo(0,0)}
function go(i){tab=i;[home,map,quick,mistakes,stats][i]()}
const intro=[11,1,3,5,8,13,15,17].map(i=>C[i].qs[i==1||i==13||i==17?1:0])
function pack(){let d=due().sort((a,b)=>Number(!!rec(b).miss)-Number(!!rec(a).miss)),n=Q.filter(x=>!rec(x).tries)
if(!done())return intro
return [...new Set([...d.slice(0,4),...n,...d,...shuffle(Q).sort((a,b)=>rec(a).level-rec(b).level)])].slice(0,8)}
const icons=['M4 5h16v14H4zM8 9h8M8 13h5','M9 4H4v5M15 4h5v5M4 15v5h5M15 20h5v-5M8 12l3 3 5-6','M4 19l4-1L20 6l-3-3L5 15zM12 20h9','M3 4h7l2 2 2-2h7v15h-7l-2 2-2-2H3zM12 6v15']
function tile(i,t,s,f){return btn('<i><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.7"><path d="'+icons[i]+'"/></svg></i>'+t+'<small>'+s+'</small>',f,'tile')}
function plan(){return '<details><summary>两周复习安排</summary><p>第 1–2 天　每天先做 8 题，摸清薄弱点。</p><p>第 3–8 天　按时间线每天过 2–3 课，优先练没做过的题。</p><p>第 9–11 天　先回忆错题，再练综合表达。</p><p>第 12–14 天　闭卷复述星标内容，回看速记，查漏补缺。</p><small>从首次答题开始计天。每日练习优先安排到期题和新题，做完一轮可以休息。</small></details>'}
function map(u=-1){tab=1;render('<h2>历史时间线</h2><p class="muted">点一个章节，从当时的人面临的问题开始。</p><div class="chips">'+btn('全部','map()',u<0?'primary':'light')+units.map((t,i)=>btn(t,'map('+i+')',u==i?'primary':'light')).join('')+'</div>'+units.map((t,j)=>u>=0&&u!=j?'':'<h2>'+t+'</h2><p>'+['采集狩猎 → 农业定居 → 早期国家','夏 → 商 → 西周 → 东周（春秋、战国）','秦 → 西汉 → 新 → 东汉','魏蜀吴 → 西晋 → 东晋与十六国 → 南北朝 → 隋'][j]+'</p>'+C.map((c,i)=>unit(i)==j?btn('<b>'+num(i)+'</b><span>'+c.title+'<br><small>'+c.story+'</small></span><small>'+done(c.qs)+'/'+c.qs.length+'</small>','lesson('+i+')','item'):'').join('')).join(''))}
function refs(i){let j=[11,1,8,13].indexOf(i);return j<0?"":btn("体验本课故事","enter("+j+")","light")}
function lesson(i){let c=C[i];render(btn('‹ 时间线','map('+unit(i)+')')+'<section class="card"><small>'+title(i)+'</small><h2>'+c.title+'</h2><p>'+c.story+'</p>'+(i===11?sim():'')+btn('进入现场 · '+c.qs.length+' 题','start(C['+i+'].qs,0)','primary wide')+btn('直接闭卷回忆','start(C['+i+'].qs,1)','wide')+'</section>'+refs(i)+'<h2>本课速记</h2>'+c.qs.map(flash).join(''))}
function flash(x){return '<details><summary>'+x.q+'</summary><p><strong>'+x.a+'</strong></p><p>'+x.e+'</p>'+refs(x.i)+'</details>'}
function quick(){render('<h2>考前速记</h2><div class="chips">'+btn('星标重点','filterCards(true)')+btn('全部','quick()')+btn('综合表达','essay()','primary')+'</div><input placeholder="搜索人物、年代、事件" oninput="filterCards(false,this.value)"><div id="cards"></div>');filterCards(false)}
function filterCards(star,s=''){if(star)$('input').value='';$('#cards').innerHTML=C.map(c=>{let a=c.qs.filter(x=>(!star||x.q.startsWith('★'))&&(x.q+x.a+x.e+c.title).includes(s.trim()));return a.length?'<h3>'+c.title+'</h3>'+a.map(flash).join(''):''}).join('')||'没找到，换一个关键词试试。'}
function mistakes(){render('<h2>再试一次</h2><p>答错或没想全的题会留在这里。换一天闭卷答全后移出。</p>'+(weak().length?btn('闭卷重练 · '+Math.min(weak().length,8)+' 题','start(shuffle(weak()).slice(0,8),1)','primary wide')+weak().map(flash).join(''):'<section class="card">目前没有待订正的题。</section>'+btn('试试闭卷回忆','start(pick(),1)','primary')))}
function pick(){return [...new Set([...shuffle(weak()),...shuffle(due()),...shuffle(Q.filter(x=>rec(x).tries)),...shuffle(Q)])].slice(0,6)}
const corrections=[
[0,2,'北京人会人工取火，使用磨制石器。'],[1,0,'河姆渡人住半地穴式房屋，种粟。'],[3,3,'西周分封后，诸侯完全没有独立性。'],[5,4,'商鞅在黄河上修建都江堰。'],[8,4,'秦始皇统一文字，推广楷书。'],[11,0,'汉武帝采纳董仲舒的推恩令。'],[13,1,'张骞第一次出使西域，西域就正式归属中央政权。'],[14,0,'蔡伦在东汉首次发明纸。'],[15,0,'曹操在赤壁打败袁绍，奠定统一北方的基础。'],[16,0,'孝文帝把都城迁到了建康。'],[17,2,'江南开发标志着经济重心已经完成南移。'],[18,1,'贾思勰把圆周率精确到小数点后第七位。']]
let fixes=corrections.map(([i,j,s])=>{let x=C[i].qs[j];x.wrong=s;return x})
function start(a,mode){session={ids:a.map(x=>x.id),mode,total:a.length,right:0,errors:[]};ask()}
function resume(){session=structuredClone(S.pending);ask()}
function ask(){let {ids,total,mode,right,errors}=session
if(!ids.length){render('<section class="card"><small>本轮完成</small><h1>'+right+' / '+total+' 题'+(mode===0?'答对':'答对或自评答全')+'</h1><p>'+(errors.length?'先看漏掉的要点，明天再合上资料讲一遍。':'休息一下，隔天再试试能否独立说出原因。')+'</p>'+btn('返回探索','go(0)','primary')+' '+btn('看进度','go(4)')+'</section>'+errors.map(id=>flash(byId[id])).join(''));return}
let x=byId[ids[0]],oral=mode===1||mode===3||mode===2&&(rec(x).tries||total-ids.length>=5)
session.oral=!!oral;session.lock=false
let body=mode===3?'AI 展签说，“'+x.wrong+'”':oral?(prompts[x.q]||x.q):x.q
render('<div class="row"><small>'+C[x.i].title+'</small><b>'+(total-ids.length+1)+' / '+total+'</b></div>'+bar(total-ids.length,total)+'<section class="card"><span class="tag">'+(mode===3?'纠错 · 请把这句话改对':oral?'闭卷 · 先说答案和理由':'选择最合适的一项')+'</span><h2 class="q">'+body+'</h2><div id="answers">'+(oral?btn('说完了，核对答案','reveal()','primary wide'):shuffle([0,1,2]).map((v,i)=>btn('<b>'+'ABC'[i]+'</b>'+x.o[v],'grade('+(v===0)+',this)','choice '+(v===0?'correct':''))).join(''))+'</div><div id="feedback"></div></section>')}
function explain(x){return '<strong>'+x.a+'</strong><p>'+x.e+'</p>'}
function reveal(){let x=byId[session.ids[0]];$('#answers').innerHTML='<div class="note">'+explain(x)+'</div><p class="muted">按关键意思核对，猜到一部分也算没答全。</p><div class="chips">'+btn('没想起','grade(false)')+btn('漏了点','grade(false)')+btn('答全了','grade(true)','primary')+'</div>'}
function grade(ok,el){let s=session;if(s.lock)return;s.lock=true
let x=byId[s.ids.shift()],d=day(),r=rec(x),o=s.oral
if(ok)s.right++;else s.errors.push(x.id)
S.start??=d;S.log[d]=(S.log[d]||0)+1
let level=ok?(r.level||0)+(r.last===d&&r.level?0:1):0,miss=!ok||!!(r.miss&&(!o||r.failed===d))
S.r[x.id]={tries:(r.tries||0)+1,level,last:d,oral:ok&&(o||!!r.oral),next:d+(miss||level<2?1:level===2?3:5),miss,failed:ok?r.failed??-1:d}
$('nav').children[3].textContent='错题 '+weak().length;S.pending=s.ids.length?structuredClone(s):null;save()
document.querySelectorAll('#answers button').forEach(b=>b.disabled=true)
if(el){$('.correct').classList.add('ok');if(!ok)el.classList.add('bad')}
$('#feedback').innerHTML='<div class="note '+(ok?'':'bad')+'">'+(ok?'回答正确':'已记入错题')+(o?'':'<hr>'+explain(x))+'</div>'+btn(s.ids.length?'下一题 →':'看本轮结果','ask()','primary wide')+'<p></p>'+refs(x.i)
$('#feedback').scrollIntoView({block:'nearest'})}
function essay(){let a=[
['材料一，周王授予诸侯土地和人民。材料二，秦朝地方官由中央任免。比较两种制度。','指出分封制和郡县制。','分封制下诸侯拥有较大独立性。','郡县制下中央直接控制地方，加强中央集权。'],
['从生产和作战两方面，说明商鞅变法为什么能使秦国强大。','奖励耕织，鼓励粮食和布帛生产。','奖励军功，提高军队战斗力。','增强国力，为秦统一全国奠定基础。'],
['一段材料说春秋战乱使农田荒芜，另一段说许多小国逐渐合并。两段矛盾吗？','不矛盾，反映战争的不同影响。','战争破坏生产，带来灾难。','客观上促进局部统一和民族交融。'],
['汉初减轻赋税，汉武帝却加强对经济的管理。结合背景说明原因。','汉初经济凋敝，需要休养生息、恢复生产。','文景之治后国力增强，但私人铸币、豪强控制盐铁。','收回铸币权、盐铁官营，有利于改善财政、巩固大一统。'],
['从四方面口述汉武帝如何巩固大一统。','政治上推恩令、刺史制度，加强地方控制。','经济上统一铸造五铢钱、盐铁官营。','思想上尊崇儒术、兴办太学。','军事上北击匈奴、设河西四郡。'],
['材料说北方农民渡江后推广新农具。提取一个原因，补充两个材料外的条件，并说明影响。','北民南迁带来劳动力、工具和技术。','另答两项即可，如自然条件优越、社会较安定、政府支持、南北人民共同努力。','为经济重心南移奠定基础。']]
render(btn('‹ 速记','quick()')+'<h2>综合表达</h2><p>先用纸笔写出答案，再展开逐项打勾。这里仅作自查，不计入进度。</p>'+a.map(([q,...p],i)=>'<section class="card"><h3>'+num(i)+'　'+q+'</h3><details><summary>核对要点</summary>'+p.map(t=>'<label><input type="checkbox" style="width:auto">'+t+'</label>').join('')+'</details></section>').join(''))}
function stats(){render('<h2>我的进度</h2><section class="card"><h3>已练 '+done()+' / '+Q.length+' 题</h3>'+bar(done(),Q.length)+'跨天答对且有闭卷答全记录 '+Q.filter(stable).length+' 题 · 待订正 '+weak().length+' 题<p class="muted">闭卷题由自己评价。这里记录练习情况，不能换算成考试分数。</p></section><div class="chips">'+btn('导出进度','backup()','primary')+btn('恢复进度',"$('input').click()")+'</div><input hidden type="file" accept=".json" onchange="restore(this)"><p class="muted">只保存在当前浏览器。换手机、清理缓存前请先导出。</p>'+C.map((c,i)=>btn('<span>'+c.title+'<br><small>已练 '+done(c.qs)+' / '+c.qs.length+'　待订正 '+c.qs.filter(x=>rec(x).miss).length+'　跨天答全 '+c.qs.filter(stable).length+'</small></span>','lesson('+i+')','item')).join(''))}
function backup(){let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({version:1,...S})],{type:'application/json'}));a.download='history-'+day()+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)}
async function restore(input){try{let v=JSON.parse(await input.files[0].text()),valid=n=>Number.isSafeInteger(n)&&n>=0&&n<1e7
if(v.version!==1||!v.log||!v.r||!(v.start==null||valid(v.start))||!Object.values(v.log).every(valid)||!Object.entries(v.r).every(([id,r])=>/^H7A-\d+-\d+$/.test(id)&&byId[id]&&['level','tries','last','next'].every(k=>valid(r[k]))&&typeof r.miss==='boolean'&&typeof r.oral==='boolean')||v.pending&&(![0,1,2,3].includes(v.pending.mode)||!valid(v.pending.total)||!valid(v.pending.right)||![...v.pending.ids,...v.pending.errors].every(n=>typeof n==='string'&&Object.hasOwn(byId,n))))throw Error()
if(confirm('用备份替换本机的练习记录？')){S=v;save();stats()}}catch{alert('请使用本站导出的进度文件。')}}
const prompts={
'哪一组全是战国七雄？':'完整说出战国七雄。',
'★哪组工程分别对应北击匈奴与南征百越？':'秦朝北击匈奴、南征百越分别修建什么工程？',
'哪组分别对应数学、农学？':'说出秦汉时期的数学与农学代表著作各一部。',
'哪种宗教在我国本土兴起？':'佛教和道教中，哪种在我国本土兴起？',
'评价秦始皇时，哪组史实兼顾了功和过？':'评价秦始皇，分别举出功和过的史实。',
'★AI说北京人用磨制石器种水稻。哪组证据更吻合北京人的生活？':'北京人用什么石器？怎样获取食物、使用火？',
'★西安一处遗址发现粟和彩陶。属于哪组？':'西安一处遗址发现粟和彩陶。说出居民和流域。',
'★北击匈奴、设河西四郡属于哪一方面？':'汉武帝巩固大一统有哪些军事措施？',
'★要让王国越分越小，汉武帝该采纳谁的什么建议？':'汉武帝怎样削弱诸侯王势力？说出建议者、措施和原理。'}
function sim(){return '<div class="note"><b>试着分一分封地</b><p>假设每代都把每块封地均分给两个子弟，看看最大的一块会怎样变化。</p><div id="land">'+splitLand(1)+'</div><small>用等分演示变化趋势，实际分封比例并不固定。</small></div>'}
function splitLand(n){return '<div style="display:flex;gap:3px;margin:12px 0">'+Array.from({length:n},(_,k)=>'<div style="background:'+(k%2?'#b67044':'#21625a')+';flex:1;height:36px;border-radius:4px"></div>').join('')+'</div><p>'+n+' 块 · 每块占原来的 '+(100/n)+'%</p>'+btn(n===8?'重新推演':'传给下一代', "$('#land').innerHTML=splitLand("+(n===8?1:n*2)+")")+(n==8?'<p>总面积没变，单个诸侯王掌握的土地却变小了。这就是推恩令削弱王国势力的道理。</p>':'')}
