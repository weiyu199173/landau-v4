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
test('平移方向及重合位置',()=>{
 assert.match(read('L0-07',20),/最低点 \(2, 0\).*向右/);
 assert.match(read('L0-07',-20),/最低点 \(-2, 0\).*向左/);
 assert.match(read('L0-07',0),/重合/);
});
test('极限误差边界严格排除等号',()=>{
 for(let p=5;p<=50;p++){
  let k=1;while(k*p<=100)k++;
  assert.ok(read('L1-01',p).includes('第 '+k+' 项起'));
 }
});
test('复平面四分之一圈及回到原位',()=>{
 for(const [n,x,y] of [[0,1,0],[90,0,1],[180,-1,0],[270,0,-1],[360,1,0]]){
  assert.ok(read('L3-01',n).includes('('+x+', '+y+')'));
 }
});
test('单摆镜像与固定绳长',()=>{
 for(let n=0;n<=80;n++){
  const xy=a=>read('L2-01',a).match(/-?\d+\.\d+/g).map(Number);
  const [x,y]=xy(n),[u,v]=xy(-n);
  assert.ok(Math.abs(Math.hypot(x,y)-1)<.001&&x+u===0&&v===y);
 }
});
test('共轭差商沿不同路径有不同极限',()=>{
 for(const [a,z] of [[0,'(1, 0)'],[45,'(0, -1)'],[90,'(-1, 0)'],[135,'(0, 1)']])
  assert.ok(read('L3-02',a).endsWith(z));
});
test('真空信号每微秒约传播三百米',()=>{
 for(let t=0;t<=4;t++)assert.equal(read('L5-01',300*t),'单程约 '+t+'.000 μs');
});
test('球面八分之一的角盈',()=>assert.equal(read('L6-01',90),'内角和 270°　·　角盈 90°'));
test('外部引力平方反比',()=>assert.match(read('L6-11',4),/0\.0625/));
test('细分守恒总质量',()=>{
 for(let n=2;n<=32;n++)assert.ok(Math.abs(n*Number(read('L7-01',n).split(' ')[1])-1)<.002);
});
