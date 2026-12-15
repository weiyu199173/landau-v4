// Keep the actual textbook alive while switching views. No copy of its HTML or state.
window.LandauReading = function(c){
 const desk=document.getElementById('desk'), host=document.getElementById('original');
 const url=c.url+'/'+c.key+'.html', target=url+'?iv=embed#'+c.anchor;
 const controls=[...desk.querySelectorAll('[data-read]')];
 if(!c.ready)desk.querySelector("[data-read=guide]").textContent="互动导学";
 let frame;
 host.replaceChildren();
 function view(mode,locate=false){
  desk.dataset.view=mode;
  controls.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.read===mode)));
  if(mode==='guide')return;
  if(!frame){
   frame=document.createElement('iframe');
   frame.title=c.title+' · 教材原文';
   frame.src=target;
   frame.onload=()=>{jump();if(c.ready&&frame.isConnected)c.ready(frame,view)};
   host.append(frame);
  }else if(locate)jump();
 }
 function jump(){
  try{
   const section=frame.contentDocument.getElementById(c.anchor);
   if(section)frame.contentWindow.scrollTo(0,Math.max(0,section.getBoundingClientRect().top+frame.contentWindow.scrollY-16));
  }catch{} // Local file origins may be isolated. Native fragment navigation still works.
 }
 controls.forEach(b=>b.onclick=()=>view(b.dataset.read));
 document.getElementById('fullText').href=url+'#'+c.anchor;
 document.getElementById('pinText').onclick=()=>view(desk.dataset.view==='text'?'text':'pair',true);
 desk.onclick=e=>{
  const link=e.target.closest('a');
  if(link?.getAttribute('href')===url+'#'+c.anchor){
   e.preventDefault();view('pair',true);
  }else if(e.target.closest('#term,#derive,#notes'))view('guide');
 };
 view(c.ready?'pair':'guide');
};

// Read headings from the same document the student sees. No synthetic quiz scores.
window.LandauOutline=function([key,i,title,tags,path],book){
 const paper=document.getElementById('paper'),desk=document.getElementById('desk');
 const lesson={key,title,url:path.split('/')[0],anchor:'s-'+key+'-01'};
 document.title=title+' · 全书课堂';
 document.getElementById('crumb').textContent=book+'　/　'+key;
 desk.querySelector('[data-read=guide]').textContent='章节导读';
 paper.innerHTML='<div><div class="trailer" aria-hidden="true"></div><div class="eyebrow"></div><h2></h2><p class="topics"></p><h3>本节阅读路线</h3><div class="outlineSteps">选择「教材原文」阅读本节，或打开独立阅读。</div><div class="continueLinks"></div></div>';
 paper.scrollTop=0;
 const cover=paper.querySelector('.trailer');
 cover.dataset.film=String(i);cover.dataset.take=key.slice(-2);
 paper.querySelector('.eyebrow').textContent=book+'　/　'+key;
 paper.querySelector('h2').textContent=title;
 paper.querySelector('.topics').textContent=tags;
 const list=paper.querySelector('.outlineSteps');
 const rows=window.landauIndex,pos=rows.findIndex(r=>r[0]===key);
 for(const step of [-1,1]){
  const row=rows[pos+step];if(!row||row[1]!==i)continue;
  const a=document.createElement('a');a.href='#'+row[0];a.textContent=(step<0?'← 上一节 · ':'下一节 · ')+row[2];
  paper.querySelector('.continueLinks').append(a);
 }
 lesson.ready=(frame,view)=>{
  let doc;
  try{doc=frame.contentDocument}catch{return}
  if(!doc)return;
  const headings=[...doc.querySelectorAll('h2[id]')].filter(el=>el.id.startsWith('s-'+key+'-'));
  if(!headings.length)return;
  list.replaceChildren();
  headings.forEach((el,j)=>{
   const button=document.createElement('button');
   const copy=el.cloneNode(true);
   copy.querySelectorAll('.katex-mathml,button,.anchor').forEach(n=>n.remove());
   button.textContent=String(j+1).padStart(2,'0')+'　'+copy.textContent.trim();
   button.setAttribute('aria-pressed',String(!j));
   button.onclick=()=>{
    lesson.anchor=el.id;
    list.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
    document.getElementById('fullText').href=path+'#'+el.id;
    view('pair',true);
   };
   list.append(button);
  });
 };
 window.LandauReading(lesson);
};
