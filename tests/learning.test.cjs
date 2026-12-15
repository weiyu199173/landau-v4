const test=require('node:test'),assert=require('node:assert/strict');
require('../v4/learning.js');
const {create,KEY,BACK,OLD}=globalThis.LandauLearning;
const courses=['L0-01','L1-03','L4-01'].map((key,i)=>({key,min:[-40,1,0][i],max:[40,100,99][i],opts:[0,1,2],answers:[0,1,2]}));
const [a,b,c]=courses.map(x=>x.key);
function fixture(seed={}){
 const m=new Map(Object.entries(seed));
 const disk={getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,v)};
 const load=()=>create(courses,()=>disk);
 return {m,disk,load};
}
test('空白访问不生成学习记录',()=>{
 const {load,m}=fixture();assert.deepEqual(load().data().lessons,{});assert.equal(m.size,0);
});
test('保留 0、三课中文、滚动与旧键，二次迁移无改写',()=>{
 const s={[OLD+a]:'{"n":0,"step":0,"pre":0,"post":0,"scroll":0,"note":"位移方向"}',
 [OLD+b]:'{"n":1,"note":"导数"}',[OLD+c]:'{"n":99,"post":2}',[OLD+'last']:JSON.stringify(b),'other.app':'keep'};
 const {load,m}=fixture(s),db=load();
 assert.deepEqual(db.get(a),JSON.parse(s[OLD+a]));assert.equal(db.get('last'),b);
 assert.equal(db.get(c).n,99);assert.equal(db.get(b).note,'导数');
 const snapshot=[...m];assert.equal(load().exportText(),db.exportText());assert.deepEqual([...m],snapshot);
 db.update(a,{note:'修改'});assert.equal(load().get(a).note,'修改');
 for(const [k,v] of Object.entries(s))assert.equal(m.get(k),v);
});
test('坏字段只跳过异常值，不写回旧记录',()=>{
 const {load,m}=fixture({[OLD+a]:'{"note":"你好","n":999,"post":7}',[OLD+b]:'{',[OLD+c]:'{"version":8}'});
 const db=load();assert.deepEqual(db.get(a),{note:'你好'});assert.ok(db.status().notice);
 assert.equal(db.get(c),undefined);assert.equal(m.get(OLD+b),'{');
});
test('当前版本损坏或来自未来时停止覆盖',()=>{
 for(const raw of ['{','{"version":2}','null']){
  const {load,m}=fixture({[KEY]:raw});const db=load();
  assert.equal(db.visit(a),false);assert.equal(m.get(KEY),raw);assert.ok(db.status().locked);
 }
});
test('拒绝存储时仍可答题和导出',()=>{
 const db=create(courses,()=>{throw Error()});db.visit(a);db.answer(a,'post',0);
 assert.equal(db.status().saved,false);assert.equal(JSON.parse(db.exportText()).lessons[a].post,0);
});
test('读取中断不得部分迁移',()=>{
 const {load,m,disk}=fixture({[OLD+a]:'{"post":0}'});
 const get=disk.getItem;disk.getItem=k=>{if(k===OLD+b)throw Error();return get(k)};
 assert.equal(load().visit(b),false);assert.equal(m.has(KEY),false);
});
test('配额不足保留内存数据，恢复后可重试',()=>{
 const {load,disk}=fixture();const db=load(),set=disk.setItem;
 disk.setItem=()=>{throw Error()};assert.equal(db.update(a,{note:'草稿'}),false);
 assert.equal(db.get(a).note,'草稿');disk.setItem=set;assert.equal(db.visit(a),true);
 assert.equal(load().get(a).note,'草稿');
});
test('多标签页冲突不覆盖另一页',()=>{
 const {load}=fixture(),x=load(),y=load();x.visit(a);assert.equal(y.visit(b),false);
 assert.ok(y.status().locked);assert.equal(load().get('last'),a);
});
test('预测、独立作答、重练历史互不替代',()=>{
 const {load}=fixture(),db=load();db.visit(a);db.answer(a,'pre',0);db.answer(a,'post',1);db.answer(a,'post',0,true);
 db.update(a,{scroll:230});assert.deepEqual(load().get(a).events.map(e=>[e.kind,e.choice,e.review]),[['pre',0,false],['post',1,false],['post',0,true]]);
});
test('备份预览无写入，覆盖后可撤销',()=>{
 const {load,m}=fixture(),db=load();db.visit(a);db.update(a,{note:'中文'});const file=db.exportText();
 db.visit(b);const prior=db.exportText();assert.deepEqual(db.preview(file),{count:1,conflicts:1,removed:1});assert.equal(db.exportText(),prior);
 db.replace(file);assert.equal(load().exportText(),file);assert.ok(m.has(BACK));db.undo();assert.equal(load().exportText(),prior);
});
test('拒绝未知课号、错误版本、越界与损坏备份',()=>{
 const {load,m}=fixture(),db=load();db.visit(a);const before=m.get(KEY);
 for(const fields of [{version:2},{lessons:{foreign:{}}},{lessons:{[a]:{n:99}}},{goal:0},{lessons:{[a]:{events:[null]}}}]){
  assert.throws(()=>db.replace(JSON.stringify({...db.data(),...fields})));
 }
 assert.throws(()=>db.replace('{'));assert.equal(m.get(KEY),before);assert.equal(m.has(BACK),false);
});
test('导入写入失败不改变原进度',()=>{
 const {load,disk,m}=fixture(),db=load(),file=db.exportText();db.visit(b);const before=db.exportText(),old=m.get(KEY);
 disk.setItem=(k,v)=>{if(k===KEY)throw Error();m.set(k,v)};
 assert.throws(()=>db.replace(file));assert.equal(db.exportText(),before);assert.equal(m.get(KEY),old);
});
