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

test('L0-02 · 核对全部目标高度的交点、投影、时刻与迁移题',()=>{
 const c=byKey('L0-02');
 const height=t=>20*t-5*t*t;
 for(let n=0;n<=25;n++){
  const [svg,text]=LandauExperiments.render(c.model,n);
  const roots=[...text.matchAll(/([\d.]+) s/g)].map(m=>Number(m[1]));
  const expected=n>20?0:n===20?1:2;
  assert.equal(roots.length,expected);
  const points=[...svg.matchAll(/<circle cx="([^"]+)" cy="([^"]+)"/g)];
  assert.equal(points.length,expected);
  for(const [i,t] of roots.entries()){
   assert.ok(t>=0&&t<=4);
   assert.ok(Math.abs(height(t)-n)<=.011);
   assert.ok(Math.abs((Number(points[i][1])-60)/120-t)<.00051);
   assert.equal(Number(points[i][2]),210-7*n);
  }
  if(expected===2)assert.ok(roots[0]<roots[1]&&Math.abs(roots[0]+roots[1]-4)<1e-9);
 }
 assert.deepEqual([height(1),height(3)],[15,15]);
 assert.equal(c.opts[c.correct],'在 1 s 和 3 s');
 assert.deepEqual([height(.5),height(3.5)],[8.75,8.75]);
 assert.equal(c.answers[c.right],(3.5-.5)+' s');
});
test('L0-03 · 全部 41 个位置逐点核验，左右端点和严格不等号分开处理',()=>{
 const c=byKey('L0-03');
 for(let n=4980;n<=5020;n++){
  const [svg,text]=LandauExperiments.render(c.model,n);
  assert.equal(text.endsWith('合格'),n>=4990&&n<=5010);
  const x=Number([...svg.matchAll(/<circle cx="([^"]+)"/g)].at(-1)[1]);
  assert.equal(x,60+(n-4980)*12);
  assert.equal(text.split('距离 ')[1],read('L0-03',10000-n).split('距离 ')[1]);
 }
 assert.equal(c.opts[c.correct],'第一根和第二根');
 assert.deepEqual([4990,5006,5011].map(n=>read(c.key,n).endsWith('合格')),[true,true,false]);
 assert.deepEqual(c.answers.filter(a=>Math.abs(Math.round(parseFloat(a)*10)-200)<2),[c.answers[c.right]]);
});
test('L0-04 · 按轮递推，首轮从零开始，核对严格超出阈值',()=>{
 const c=byKey('L0-04');let total=100,first=null;
 for(let n=0;n<=10;n++){
  const [svg,text]=LandauExperiments.render(c.model,n);
  assert.equal(+text.match(/(\d+) 个光点/)[1],total);
  assert.equal((svg.match(/<circle/g)||[]).length,n+1);
  if(total>1000&&first===null)first=n;
  total*=2;
 }
 assert.equal(first,4);assert.equal(c.opts[c.correct],'51200 个');
 let round=0;for(let k=50;k<=1600;k*=2)round++;
 assert.equal(c.answers[c.right],round+' 次');
});
test('L0-05 · 301 个输入分别与未约分的商比对，排除点只保留空心圆',()=>{
 const c=byKey('L0-05');
 for(let n=-100;n<=200;n++){
  const x=n/100,[svg,text]=LandauExperiments.render(c.model,n);
  assert.ok(svg.includes('cx="370" cy="133"'));
  if(n===100){
   assert.ok(text.includes('原式无定义')&&text.endsWith('多项式 3'));
   assert.equal(svg.match(/<circle/g).length,1);
  }else{
   const q=(x*x*x-1)/(x-1);
   assert.ok(Math.abs(q-Number(text.match(/原式 ([\d.]+)/)[1]))<1e-11);
   assert.equal(svg.match(/<circle/g).length,2);
  }
 }
 assert.equal(c.opts[c.correct],'没有定义');assert.equal(c.answers[c.right],'(2, 4)');
});
