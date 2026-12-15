/* Landau IV. No DOM dependency. The original per-lesson keys are read only. */
(function(root){
'use strict';
const KEY='landau.iv.learning.v1', BACK=KEY+'.before-import', OLD='landau.iv.studio.';
const isObject=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
const empty=()=>({format:'landau-iv',version:1,last:null,lessons:{},goal:2});
const stamp=n=>Number.isSafeInteger(n)&&n>=0&&n<=8640000000000000;
function create(courses,open=()=>localStorage){
 const ids=new Map(courses.map(c=>[c.key,c]));
 let db=empty(),disk,baseline=null,locked='',notice='',saved=true;
 function clean(c,src,legacy=false){
  if(!isObject(src))throw Error('课节数据不是对象');
  const out={};
  const tests={
   n:x=>Number.isInteger(x)&&x>=c.min&&x<=c.max,
   step:x=>[0,1,2,3].includes(x),noteStep:x=>[0,1,2,3].includes(x),scroll:x=>Number.isFinite(x)&&x>=0,
   pre:x=>Number.isInteger(x)&&x>=0&&x<c.opts.length,
   post:x=>Number.isInteger(x)&&x>=0&&x<c.answers.length,
   note:x=>typeof x==='string',noteAnchor:x=>x===null||(isObject(x)&&Object.keys(x).length===2&&Number.isSafeInteger(x.index)&&x.index>=0&&typeof x.quote==='string'&&x.quote.length>0&&x.quote.length<=1000),favorite:x=>typeof x==='boolean',
   visited:stamp,updated:stamp,reviewed:stamp,self:x=>['初识','理解','能独立应用'].includes(x),
   events:x=>Array.isArray(x)&&x.every(e=>isObject(e)&&stamp(e.at)&&
    ['pre','post'].includes(e.kind)&&e.version===1&&tests[e.kind](e.choice)&&
    typeof e.review==='boolean'&&Object.keys(e).every(k=>['at','kind','choice','version','review'].includes(k)))
  };
  for(const key of Object.keys(src)){
   if(Object.hasOwn(tests,key)&&tests[key](src[key]))out[key]=src[key];
   else if(!legacy)throw Error(c.key+' 中有不支持的字段或值：'+key);
   else notice='旧记录有异常字段，已保留可用部分，原件未改动。';
  }
  return out;
 }
 function parse(text){
  const v=JSON.parse(text);
  if(!isObject(v)||v.format!=='landau-iv'||v.version!==1||!isObject(v.lessons)||
    !(v.last===null||ids.has(v.last))||!Number.isInteger(v.goal)||v.goal<1||v.goal>7||
    Object.keys(v).some(k=>!['format','version','last','goal','lessons'].includes(k)))
   throw Error('无法识别备份格式或版本');
  for(const [id,row] of Object.entries(v.lessons)){
   if(!ids.has(id))throw Error('未识别的课号 '+id);
   v.lessons[id]=clean(ids.get(id),row);
  }
  if(v.last!==null&&!Object.hasOwn(v.lessons,v.last))throw Error('最近一课缺少记录');
  return v;
 }
 function check(){
  if(locked)throw Error(locked);
  if(disk.getItem(KEY)!==baseline){
   locked='其他页面已更新记录。请先导出本页副本，再刷新。';throw Error(locked)
  }
 }
 function persist(){
  try{
   check();
   const next=JSON.stringify(db);
   if(next!==baseline)disk.setItem(KEY,next);
   baseline=next;saved=true;
  }catch{saved=false}
  return saved;
 }
 function load(){
  try{disk=open();baseline=disk.getItem(KEY)}
  catch{locked='浏览器不允许本地存储。';saved=false;return}
  if(baseline!==null){
   try{db=parse(baseline)}
   catch{locked='已有数据损坏或版本较新，已停止覆盖。';saved=false}
   return;
  }
  // Stage all reads before the first write. Never invent visits or answer times.
  try{
   const read=id=>{
    const raw=disk.getItem(OLD+id);
    if(raw===null)return;
    try{return JSON.parse(raw)}catch{notice='旧记录无法解析，原件已保留。'}
   };
   for(const [id,c] of ids){
    const row=read(id);
    if(isObject(row)&&!Object.hasOwn(row,'version')){
     const value=clean(c,row,true);
     if(Object.keys(value).length)db.lessons[id]=value;
    }else if(row!==undefined)notice='跳过未知旧记录，原件已保留。';
   }
   const last=read('last');
   if(ids.has(last)&&db.lessons[last])db.last=last;
  }catch{locked='无法完整读取旧记录，已停止覆盖。';saved=false;return}
  if(Object.keys(db.lessons).length)persist();
 }
 function update(id,patch){
  if(!ids.has(id))throw Error('未知课号');
  const row=clean(ids.get(id),{...db.lessons[id],...patch});
  db.lessons[id]=row;
  return persist()
 }
 function visit(id,at=Date.now()){
  if(!ids.has(id))throw Error('未知课号');
  db.last=id;
  return update(id,{visited:at,updated:at})
 }
 function answer(id,kind,choice,review=false,at=Date.now()){
  if(!['pre','post'].includes(kind))throw Error('未知题型');
  const events=[...(db.lessons[id]?.events||[]),{at,kind,choice,version:1,review}];
  return update(id,{[kind]:choice,events,updated:at})
 }
 function preview(text){
  const next=parse(text),keys=Object.keys(next.lessons);
  return {count:keys.length,conflicts:keys.filter(k=>db.lessons[k]).length,
    removed:Object.keys(db.lessons).filter(k=>!next.lessons[k]).length};
 }
 function replace(text){
  const next=parse(text);
  check();
  const prior=JSON.stringify(db),serialized=JSON.stringify(next);
  disk.setItem(BACK,prior);
  check();
  disk.setItem(KEY,serialized);
  baseline=serialized;db=next;saved=true;notice='';
 }
 load();
 return {visit,update,answer,preview,replace,
  undo(){const prior=disk.getItem(BACK);if(!prior)throw Error('暂无恢复点');replace(prior)},
  canUndo(){try{return !!disk.getItem(BACK)}catch{return false}},
  exportText:()=>JSON.stringify(db,null,2),
  data:()=>JSON.parse(JSON.stringify(db)),
  get:id=>id==='last'?db.last:db.lessons[id]?JSON.parse(JSON.stringify(db.lessons[id])):undefined,
  goal(n){if(!Number.isInteger(n)||n<1||n>7)throw Error('目标需为 1–7 天');db.goal=n;return persist()},
  status:()=>({saved,notice,locked,message:[notice,locked,saved?'仅保存在当前浏览器，清除数据前请导出备份。':'更改仅本页可用，离开前请导出或复制笔记。'].filter(Boolean).join(' ')})
 };
}
root.LandauLearning={create,KEY,BACK,OLD};
})(globalThis);
