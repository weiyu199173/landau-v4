'use strict';
const $=id=>document.getElementById(id),all=s=>document.querySelectorAll(s),on=(id,fn)=>$(id).onclick=fn;
let paused=matchMedia('(prefers-reduced-motion: reduce)').matches,active=-1,frame,resizeTimer;
const sky=$('sky'),ctx=sky.getContext('2d'),plate=document.createElement('canvas');
function paint(){
 if(!ctx)return;
 const w=plate.width=sky.width=Math.min(2000,Math.round(sky.clientWidth*1.35)),h=plate.height=sky.height=Math.round(w*sky.clientHeight/sky.clientWidth),m=innerWidth<=720;
 const c=plate.getContext('2d'),img=c.createImageData(w,h),a=img.data,R=m?w*.245:Math.min(w*.149,h*.265),cx=w*(m?.57:.745),cy=h*(m?.30:.47);
 let seed=734;function rand(){seed=(seed*16807)%2147483647;return seed/2147483647}
 const n=Float32Array.from({length:65536},rand);
 function noise(x,y){let i=Math.floor(x),j=Math.floor(y),t=x-i,u=y-j,k=(i+256*j)&65535;t=t*t*(3-2*t);u=u*u*(3-2*u);return (n[k]*(1-t)+n[(k+1)&65535]*t)*(1-u)+(n[(k+256)&65535]*(1-t)+n[(k+257)&65535]*t)*u}
 const exp=Math.exp,abs=Math.abs;
 for(let j=0,k=0;j<h;j++)for(let i=0;i<w;i++){
 const X=(i-cx)/R,Y=(j-cy)/R,x=X*.96-Y*.28,y=Y*.96+X*.28,r=Math.sqrt(x*x+y*y),d=abs(r-1);
 let dust=noise(x*2,y*3)*.54+noise(x*6,y*7)*.27+noise(x*15,y*20)*.13+noise(x*60,y*77)*.06;
 let neb=exp(-abs(y-.18*x+.25+dust*.6)*1.5)*dust*dust*exp(-d*.38)*145;
 let streak=Math.sqrt(x*x+y*y*43);
 let disk=exp(-abs(y)*4.6/(.4+abs(x)))*exp(-abs(x)*.55)*Math.min(1,Math.max(0,(streak-1.06)*5));
 let ring=exp(-d*6)*.77+exp(-d*45)*1.8+exp(-d*200)*3.5;
 let band=(y>0?.48:1)*exp(-d*2.9)*(r>1?1:.02);
 let v=(noise(streak*46,x*3)*.6+noise(streak*140,y*5)*.4);
 let glow=(disk*(.3+v*v*3+exp(-abs(y)*48)*3.8)+ring+band*(noise(r*60,x*2)+noise(r*150,x*4)))*(.89-.32*Math.tanh(x));
 if(r<1&&y<0)glow=ring;
 if(r<1){neb=0;glow*=Math.max(0,1-d*8)}
 const grain=rand()*5;
 a[k++]=4+grain+neb*.34+glow*207;a[k++]=8+grain+neb*.97+glow*(101+glow*20);a[k++]=15+grain+neb*1.24+glow*(46+glow*22);a[k++]=255;
 }
 c.putImageData(img,0,0);
 for(let i=0;i<w*h/450;i++){let x=rand()*w,y=rand()*h;if(Math.hypot(x-cx,y-cy)<R*1.06)continue;let z=rand()**8;c.fillStyle='rgba(227,246,255,'+(.15+z*.78)+')';c.beginPath();c.arc(x,y,.38+z*1.18,0,7);c.fill();if(z>.99){c.fillRect(x-5,y,10,.6);c.fillRect(x,y-5,.6,10)}}
}
function animate(t){
 if(active!==-1||!ctx)return;
 let p=paused||innerWidth<=720?0:Math.min(1,scrollY/(innerHeight*.55)),w=sky.width,h=sky.height;
 if(scrollY<$('film').offsetHeight){
 const z=1+p*.76+(paused?0:.014*(1+Math.sin(t/3700)));
 ctx.drawImage(plate,-w*(z-1)*.78,-h*(z-1)*.48,w*z,h*z);
 if(!paused){ctx.globalCompositeOperation='lighter';for(let i=0;i<125;i++){let x=(i*397+t*.007*(1+i%4))%w,y=(i*217+h-Math.sin(i)*t*.002+h*100)%h;ctx.fillStyle='rgba(255,222,170,'+(.32+.29*Math.sin(t*.001+i))+')';ctx.fillRect(x,y,2,2)}ctx.globalCompositeOperation='source-over'}
 document.querySelector('.hero').style.transform='translateY('+(-90*p)+'px)';document.querySelector('.hero').style.opacity=1-p*.92;
 }
 if(!paused && scrollY < $('film').offsetHeight)frame=requestAnimationFrame(animate)
}
function start(){cancelAnimationFrame(frame);if(!ctx){$('motion').hidden=true;return}$('motion').textContent=paused?'开启动效':'暂停动效';animate(performance.now())}
window.addEventListener('scroll',()=>{if(active===-1&&!paused&&scrollY<$('film').offsetHeight)start()},{passive:true});
on('motion',()=>{paused=!paused;start()});
const {mint,gold,path}=LandauExperiments;
function wave(){
 const v=+$('phase').value,p=v*Math.PI/180,f=x=>Math.sin(x*.019),g=x=>Math.sin(x*.019+p);
 $('wave').innerHTML=path(x=>125-52*f(x),mint,2,900)+path(x=>125-52*g(x),gold,2,900)+path(x=>125-52*(f(x)+g(x)),'white',4,900);
 $('angle').textContent=v+'°';$('amp').textContent=(2*Math.abs(Math.cos(p/2))).toFixed(2)+' A';
 $('why').textContent=(v===180?'正好相消。一个波的波峰遇到另一个波的波谷。':v%360===0?'同相叠加，合成振幅达到单列波的两倍。':'试试 180°，看看合成波有什么变化。')+'　合成振幅 = 2A |cos(Δφ / 2)|，A 为单列波的振幅。'
}
$('phase').oninput=wave;all('[data-p]').forEach(b=>b.onclick=()=>{$('phase').value=b.dataset.p;wave()});wave();
const courses=globalThis.LandauCourses;
const books=['从数轴到波','从极限到方程','从约束到相空间','从复平面到特殊函数','从光速到四维时空','从场到电磁波','从等效原理到弯曲时空','从作用量到场方程'];
$('volumes').innerHTML=books.map((b,i)=>'<a href="'+(i?'vol'+(i+1):'sample')+'/index.html"><em>0'+(i+1)+'</em>　'+b+'　↗</a>').join('');
function graph(i,n){return LandauExperiments.render(courses[i].model,n)}
const learning=LandauLearning.create(courses);
const get=id=>learning.get(id);
function reportSave(){
 const status=learning.status();
 if($('saved'))$('saved').textContent=status.message;
 $('saveAlert').hidden=status.saved&&!status.notice;
 $('saveAlert').textContent=$('saveAlert').hidden?'':status.message
}
let expanded=false;
function cards(){
 $('cards').innerHTML=courses.slice(0,expanded?courses.length:3).map((c,i)=>'<a class="card" href="#'+c.key+'"><small>'+c.book+'　/　'+c.key+'</small><svg viewBox="0 0 600 250" aria-hidden="true">'+graph(i,c.init)[0]+'</svg><h3>'+c.title+'</h3><p>'+c.q+'</p><span>'+(get(c.key)?.post===c.right?'已通过 · 回顾':get(c.key)?'继续学习':'进入课程')+'　→</span></a>').join('');
 const more=$('moreLessons');
 if(more){
  more.hidden=courses.length<=3;
  more.textContent=expanded?'收起其他短课 ↑':'查看全部 '+courses.length+' 节互动短课 ↓';
  more.setAttribute('aria-expanded',expanded);
  more.onclick=()=>{expanded=!expanded;cards();
   if(expanded)$('cards').children[3]?.focus();else $('lessons').scrollIntoView()
  };
 }
 $('resume').href='#L0-01';$('resume').textContent='开始学习 ↗';const c=courses.find(c=>get('last')===c.key);if(c){$('resume').href='#'+c.key;$('resume').textContent='继续学习 ↗'}
}
let c,s,tool='解释',compact=matchMedia('(max-width:1050px)');
const panel=(side,hide)=>$('desk').classList.toggle('hide'+side,hide);
let scrollTimer;
function save(){
 clearTimeout(scrollTimer);scrollTimer=null;
 learning.update(c.key,s);reportSave()
}
function flushScroll(){if(scrollTimer)save()}
window.addEventListener('pagehide',flushScroll);
document.addEventListener('visibilitychange',()=>{if(document.hidden)flushScroll()});
// Keep note anchors independent from transient hints and live chart readouts.
function sentences(){
 const rows=[];
 let step=0;
 for(const node of $('paper').querySelectorAll('h3, [data-readable]')){
  if(node.tagName==='H3'){if(/^s[0-3]$/.test(node.id))step=Number(node.id[1]);continue}
  for(const match of node.textContent.matchAll(/[^。！？]+[。！？]?/gu)){
   rows.push({node,step,quote:match[0],start:match.index});
  }
 }
 return rows
}
function resolveNote(rows,anchor){
 if(!anchor)return -1;
 if(rows[anchor.index]?.quote===anchor.quote)return anchor.index;
 const matches=rows.map((r,i)=>r.quote===anchor.quote?i:-1).filter(i=>i>=0);
 return matches.length===1?matches[0]:-1
}
function showAnchor(){
 for(const old of $('paper').querySelectorAll('[data-readable] mark'))old.replaceWith(old.textContent);
 const rows=sentences(),r=rows[resolveNote(rows,s.noteAnchor)];
 if(!r)return;
 const section=r.node.closest('details');
 if(section)section.open=true;
 const before=r.node.textContent.slice(0,r.start),after=r.node.textContent.slice(r.start+r.quote.length);
 const mark=document.createElement('mark');mark.textContent=r.quote;
 r.node.replaceChildren(before,mark,after);
 const paper=$('paper');
 paper.scrollTop+=mark.getBoundingClientRect().top-paper.getBoundingClientRect().top-80;
}
function noteEditor(){
 const rows=sentences(),index=resolveNote(rows,s.noteAnchor);
 const select=document.createElement('select');
 select.id='noteAnchor';select.setAttribute('aria-label','笔记关联原句');
 select.add(new Option(s.noteAnchor&&index<0?'原句已变化，按步骤定位':'跟随当前学习步骤',''));
 rows.forEach((r,i)=>select.add(new Option((i+1)+' · '+r.quote,i)));
 if(index>=0)select.value=String(index);
 const label=document.createElement('label');label.htmlFor='noteAnchor';label.textContent='关联原句';
 const note=$('note');
 note.after(label,select);
 note.value=s.note||'';
 function record(){
  const row=select.value===''?null:rows[Number(select.value)];
  s.note=note.value;s.noteStep=row?.step??s.step;
  s.noteAnchor=row&&s.note.trim()?{index:Number(select.value),quote:row.quote}:null;
  s.updated=Date.now();save();
 }
 note.oninput=record;select.onchange=()=>{record();showAnchor()};
}
function side(name){
 tool=name;
 $('right').innerHTML='<div class="line">'+['解释','推导','笔记'].map(t=>'<button data-tab="'+t+'" class="'+(t===name?'active':'')+'">'+t+'</button>').join('')+'</div>'+
 (name==='解释'?'<small>本节概念</small><h3>'+c.term+'</h3><p>'+c.def+'</p><small>关键公式</small><p>'+c.eq+'</p><button id="favorite"></button>':name==='推导'?'<h3>'+c.title+'</h3>'+c.steps.map((t,i)=>'<p>0'+(i+1)+'　'+t+'</p>').join(''):'<label for="note">我的笔记 · '+c.key+'</label><textarea id="note" placeholder="记下你的推导或疑问…"></textarea>')+'<small id="saved"></small><button id="close">收起工具栏 →</button>';
 if($('favorite')){
  const favorite=$('favorite');
  function drawStar(){
   const enabled=!!get(c.key)?.favorite;
   favorite.setAttribute('aria-pressed',enabled);
   favorite.textContent=enabled?'★ 已收藏 · 取消':'☆ 收藏公式';
  }
  favorite.onclick=()=>{learning.update(c.key,{favorite:!get(c.key)?.favorite});drawStar();reportSave()};
  drawStar()
 }
 if($('note'))noteEditor()
 all('[data-tab]').forEach(b=>b.onclick=()=>side(b.dataset.tab));on('close',()=>{panel('R',true);$('tools').focus()});save()
}
function showTool(name){panel('R',false);if(compact.matches)panel('L',true);side(name);$('right').scrollTop=0}
function chart(){
 const [svg,read]=graph(active,s.n);
 $('plot').innerHTML=svg;$('plot').setAttribute('aria-label',read);$('reading').textContent=read;
 $('number').textContent=(s.n/c.scale)+c.unit;$('slider').value=s.n;save()
}
function choices(field){
 const pre=field==='pre',opts=pre?c.opts:c.answers,tips=pre?c.tips:c.hints,answer=pre?c.correct:c.right;
 $(field).innerHTML=opts.map((v,i)=>'<button aria-pressed="'+(s[field]===i)+'" class="'+(s[field]===i?'selected':'')+'">'+String.fromCharCode(65+i)+'　'+v+'</button>').join('');
 const k=s[field];$(field+'Msg').textContent=k==null?'':(k===answer?'判断正确。':'再想一步。')+tips[k];
 Array.from($(field).children).forEach((b,i)=>b.onclick=()=>{learning.answer(c.key,field,i);s[field]=i;choices(field);$(field).children[i].focus({preventScroll:true});save()});
 $('finish').hidden=s.post!==c.right;
}
function lesson(i){
 c=courses[i];const old=get(c.key);
 s={n:c.init,step:0};
 if(old&&typeof old==='object'){
  if(Number.isInteger(old.n)&&old.n>=c.min&&old.n<=c.max)s.n=old.n;
  for(const k of ['pre','post'])if([0,1,2].includes(old[k]))s[k]=old[k];
  if(typeof old.note==='string')s.note=old.note;
  if(old.noteAnchor)s.noteAnchor=old.noteAnchor;
  if(old.noteStep!=null)s.noteStep=old.noteStep;
  if([0,1,2,3].includes(old.step))s.step=old.step;
  if(Number.isFinite(old.scroll)&&old.scroll>=0)s.scroll=old.scroll;
 }
 learning.visit(c.key);cards();document.title=c.title+' · LANDAU IV';
 const steps=['先做预测','动手验证','逐步推导','独立练习'];
 $('crumb').textContent=c.book+'　/　'+c.title;
 $('left').innerHTML='<small>互动短课　 /　'+String(courses.length).padStart(2,'0')+'</small>'+courses.map((d,j)=>'<a class="'+(i===j?'active':'')+'" href="#'+d.key+'">'+String(j+1).padStart(2,'0')+'　'+d.title+'</a>').join('')+'<small>本课步骤</small>'+steps.map((v,j)=>'<button data-step="'+j+'">0'+(j+1)+'　'+v+'</button>').join('')+'<a href="#books">原版八卷目录 ↗</a>';
 $('paper').innerHTML='<div><div class="eyebrow">'+c.book+'　/　'+c.key+'　·　互动短课</div><h2>'+c.q+'</h2><p data-readable>'+c.intro+'</p><details class="objective"><summary>学习目标与前置知识</summary><p>'+c.objective+'</p><p>建议先掌握：'+c.skill+'</p>'+c.requires.map(key=>'<a href="'+(key.startsWith('L0-')?'sample':'vol'+(+key[1]+1))+'/'+key+'.html">'+key+' ↗</a>　').join('')+'<a href="'+c.url+'/'+c.key+'.html#'+c.anchor+'">对照原文段落 ↗</a></details><div class="line"><button id="term">'+c.term+'　＋</button><a href="'+c.url+'/'+c.key+'.html">阅读原版全文 ↗</a></div>'+
 '<h3 id="s0">01　先做预测</h3><p data-readable>'+c.ask+'</p><div id="pre" class="choices"></div><p role="status" class="reply" id="preMsg"></p>'+
 '<h3 id="s1">02　动手验证</h3><p data-readable>'+c.task+'</p><div class="lab"><div class="line"><label for="slider">'+c.label+'　<b id="number"></b></label><button id="reset">恢复初值</button></div><svg id="plot" role="img" class="graph" viewBox="0 0 600 250"></svg><input id="slider" type="range" min="'+c.min+'" max="'+c.max+'"><b id="reading" aria-live="polite"></b></div>'+
 '<h3 id="s2">03　逐步推导</h3><div class="eq">'+c.eq+'</div>'+c.steps.map((v,j)=>'<details '+(j===0?'open':'')+'><summary>第 '+(j+1)+' 步　'+c.stepsTitle[j]+'</summary><p data-readable>'+v+'</p></details>').join('')+'<button id="derive">对照全部推导</button> <button id="notes">写笔记</button>'+
 '<h3 id="s3">04　独立练习</h3><p data-readable>'+c.quiz+'</p><div id="post" class="choices"></div><p role="status" class="reply" id="postMsg"></p><div id="finish" hidden><h3>本节练习已通过</h3><p>'+c.summary+'</p><a href="#'+(courses[i+1]?.key||'lessons')+'">'+(i+1<courses.length?'下一课 · '+courses[i+1].title:'回到课程总览')+' →</a></div></div>';
 panel('L',compact.matches);panel('R',compact.matches);side('解释');choices('pre');choices('post');chart();
 on('term',()=>showTool('解释'));on('notes',()=>showTool('笔记'));on('derive',()=>showTool('推导'));on('reset',()=>{s.n=c.init;chart()});
 $('slider').oninput=e=>{s.n=+e.target.value;chart()};
 const paper=$('paper');
 function highlight(){all('[data-step]').forEach((b,j)=>b.classList.toggle('active',s.step===j))}
 function jump(j){paper.scrollTop=j?$('s'+j).getBoundingClientRect().top-paper.getBoundingClientRect().top+paper.scrollTop-22:0;if(compact.matches){panel('L',true);$('s'+j).tabIndex=-1;$('s'+j).focus({preventScroll:true})}}
 all('[data-step]').forEach((b,j)=>b.onclick=()=>jump(j));paper.onscroll=null;paper.scrollTop=s.scroll||0;highlight();
 paper.onscroll=()=>{if(active<0)return;s.scroll=Math.max(0,paper.scrollTop);s.step=steps.reduce((k,_,j)=>$('s'+j).getBoundingClientRect().top<paper.getBoundingClientRect().top+90?j:k,0);if(paper.scrollTop+paper.clientHeight>=paper.scrollHeight-2)s.step=3;highlight();clearTimeout(scrollTimer);scrollTimer=setTimeout(save,180)};
 $('focusMode').textContent='专注';$('left').scrollTop=0;$('right').scrollTop=0
}
on('toc',()=>{$('desk').classList.toggle('hideL');if(compact.matches)panel('R',true)});
on('tools',()=>{$('desk').classList.toggle('hideR');if(compact.matches)panel('L',true)});
on('focusMode',()=>{const hide=$('focusMode').textContent==='专注';panel('L',hide);panel('R',hide);$('focusMode').textContent=hide?'恢复':'专注'});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&active>=0){panel('R',true);if(compact.matches)panel('L',true);$('tools').focus()}});
function route(){
 flushScroll();
 const [key,part]=(location.hash.slice(1)||'home').split('/');
 active=key==='me'?-2:courses.findIndex(c=>c.key===key);
 $('me').hidden=active!==-2;
 $('home').hidden=active!==-1;$('desk').hidden=active<0;document.body.classList.toggle('study',active>=0);cancelAnimationFrame(frame);
 if(active===-2){
  document.title='我的学习 · LANDAU IV';cards();
  LandauCenter.render({courses,learning,route:part,reportSave:()=>{reportSave();cards()}});
  window.scrollTo(0,0);
 }else if(active>=0){
  window.scrollTo(0,0);lesson(active);
  if(part==='note'||part==='formula'){
   const step=part==='formula'?2:get(c.key)?.noteStep??s.step;
   const paper=$('paper');
   paper.scrollTop=step?$('s'+step).getBoundingClientRect().top-paper.getBoundingClientRect().top+paper.scrollTop-22:0;
   showTool(part==='note'?'笔记':'推导');
   if(part==='note'){
    showAnchor();
    if(!compact.matches)$('note').focus({preventScroll:true});
   }
  }
 }
 else{document.title='LANDAU IV · 数理炼气篇';cards();if(!plate.dataset.ready){paint();plate.dataset.ready='1'}start();if(['home','books','waves','lessons'].includes(key))$(key).scrollIntoView()}
}
window.addEventListener('resize',()=>{clearTimeout(resizeTimer);resizeTimer=setTimeout(()=>{if(active===-1){paint();start()}else delete plate.dataset.ready},200)});
compact.addEventListener('change',()=>{panel('L',compact.matches);panel('R',compact.matches)});
window.addEventListener('hashchange',route);
window.addEventListener('storage',event=>{
 if(event.key===LandauLearning.KEY||event.key===null){
  $('saveAlert').hidden=false;
  $('saveAlert').textContent='其他页面的学习记录已变化。请先复制未保存的笔记，再刷新。'
 }
});
// Safe local search. Keep original volume links even when the index cannot load.
function mountCatalog(rows){
 if(!Array.isArray(rows)||!rows.length||!$('finder'))return;
 const q=$('query'),volume=$('volume'),only=$('only'),list=$('results');
 const fold=text=>text.normalize('NFKC').toLowerCase().replace(/\s+/g,'');
 const index=rows.map(([id,i,title,tags,path])=>{
  const short=courses.find(d=>d.key===id);
  return {id,i,title,tags,path,short,search:fold([id,title,tags,books[i],short?.title,short?.q,short?.term].join(' '))};
 });
 books.forEach((title,i)=>volume.add(new Option('卷 '+(i+1)+' · '+title,i)));
 let limit=8;
 function render(reset=true){
  if(reset)limit=8;
  const terms=q.value.trim().split(/\s+/).map(fold);
  const found=index.filter(d=>(!volume.value||d.i===+volume.value)&&
    (only.getAttribute('aria-pressed')!=='true'||d.short)&&terms.every(t=>d.search.includes(t)));
  const count=Math.min(limit,found.length);
  $('matches').textContent=count?'共 '+found.length+' 节 · 已显示 '+count+' 节':'没有匹配的课程。请换个关键词或清空筛选。';
  $('more').hidden=count===found.length;
  const fragment=document.createDocumentFragment();
  for(const d of found.slice(0,count)){
   const row=document.createElement('div');row.className='result';
   const code=document.createElement('em');code.textContent=d.id;
   const link=document.createElement('a');link.href=d.path;link.textContent=d.title+' ↗';
   const desc=document.createElement('small');desc.textContent='原文 · '+d.tags;link.append(desc);
   row.append(code,link);
   if(d.short){
    const a=document.createElement('a');a.href='#'+d.id;a.className='short';a.textContent='互动短课 →';a.setAttribute('aria-label',d.short.title+'互动短课');row.append(a)
   }
   fragment.append(row)
  }
  list.replaceChildren(fragment);
 }
 q.oninput=volume.onchange=()=>render();
 only.onclick=()=>{only.setAttribute('aria-pressed',only.getAttribute('aria-pressed')!=='true');render()};
 on('clear',()=>{q.value=volume.value='';only.setAttribute('aria-pressed','false');render();q.focus()});
 on('more',()=>{const prev=limit;limit+=12;render(false);list.children[prev]?.querySelector('a').focus({preventScroll:true})});
 render();$('finder').hidden=false;
}
route();
reportSave();
mountCatalog(window.landauIndex);
