const test=require('node:test');
const assert=require('node:assert/strict');
require('../v4/courses.js');
require('../v4/experiments.js');
const byKey=key=>globalThis.LandauCourses.find(c=>c.key===key);
const read=(key,n)=>globalThis.LandauExperiments.render(byKey(key).model,n)[1];

test('旧进度仍对应同一套题和正确选项',()=>{
 for(const [key,pre,post] of [['L0-01',1,0],['L1-03',2,1],['L4-01',0,2]]){
  const c=byKey(key);
  assert.deepEqual([c.correct,c.right,c.questionVersion],[pre,post,1]);
 }
});
test('正反方向路程相同，位移变号，静止时都为零',()=>{
 for(let v=-40;v<=40;v++){
  const distance=v**2/10;
  assert.equal(read('L0-01',v),'距离 '+distance+' m　·　位移 '+(v<0?-distance:distance)+' m');
 }
});
test('割线斜率在正时间间隔缩短时趋向 2',()=>{
 for(let n=1;n<=100;n++){
  const h=n/100;
  const expected=(((1+h)**2-1)/h).toFixed(2);
  assert.equal(read('L1-03',n),'割线斜率 '+expected+' m/s　·　切线斜率 2 m/s');
 }
});
test('亚光速范围内光速保持不变',()=>{
 for(let n=0;n<=99;n++){
  assert.equal(read('L4-01',n),'经典 '+((100+n)/100).toFixed(2)+'c　·　相对论 1.00c');
 }
});
