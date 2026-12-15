// Keep the actual textbook alive while switching views. No copy of its HTML or state.
window.LandauReading = function(c){
 const desk=document.getElementById('desk'), host=document.getElementById('original');
 const url=c.url+'/'+c.key+'.html', target=url+'?iv=embed#'+c.anchor;
 const controls=[...desk.querySelectorAll('[data-read]')];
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
   frame.onload=()=>jump();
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
 view('guide');
};
