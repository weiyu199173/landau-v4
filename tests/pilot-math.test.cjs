/* Numerical self-check of the lessons. Independent subject review stays open. */
const test=require('node:test'),assert=require('node:assert/strict');
require('../v4/courses.js');require('../v4/experiments.js');
const db=new Map(LandauCourses.map(c=>[c.key,c]));
const near=(value,want,tol=.000501)=>assert.ok(Math.abs(value-want)<=tol,value+' vs '+want);
function values(model,n){
 const read=LandauExperiments.render(model,n)[1];
 return read.match(/-?\d+(?:\.\d+)?/g).map(Number);
}
test('十二课题号与独立复算的预测、迁移答案一致',()=>{
 const distance=v=>Math.abs(v)/5*Math.abs(v)/2;
 const first=(a,den)=>{let k=1;while(k<=a*den)k++;return k};
 const expected={
  'L0-01':[distance(-20)+' m，−40 m',distance(-10)+' m，−10 m'],
  'L0-07':['(2, 0)','(−'+(3-1)+', 4)'],
  'L1-01':['第 '+first(1,10)+' 项','第 '+first(2,20)+' 项'],
  'L1-03':[(1.5**2-1)/.5+' m/s',((3.5**2-2.5**2)/1)+' m/s'],
  'L2-01':['一个','二'],
  'L3-01':['−1','3 + 2i'],
  'L3-02':['1 和 −1','−i'],
  'L4-01':['1.0c',(.5+.5)/(1+.5*.5)+'c'],
  'L5-01':['约 '+600/300+' μs','约 '+2*900/300+' μs'],
  'L6-01':[3*90+'°',90+90+60-180+'°'],
  'L6-11':['g₀/'+2**2,'1/'+(6/2)**2],
  'L7-01':['减半',.5*2**2+' J']
 };
 for(const [id,answers] of Object.entries(expected)){
  const c=db.get(id);assert.deepEqual([c.opts[c.correct],c.answers[c.right]],answers,id);
 }
});
test('复共轭差商用直角坐标复除法复算，不依赖极坐标二倍角实现',()=>{
 for(let n=0;n<=180;n++){
  const [u,v]=values('conjugate',n);
  const x=2*Math.cos(n*Math.PI/180),y=2*Math.sin(n*Math.PI/180);
  near(u,(x*x-y*y)/(x*x+y*y));near(v,-2*x*y/(x*x+y*y));
 }
});
test('严格误差与等号处理覆盖 46 个精度',()=>{
 for(let eps=5;eps<=50;eps++){
  const [N,first]=values('epsilon',eps);
  assert.equal(first,N+1);
  assert.ok(N*eps<=100&&first*eps>100);
 }
});
test('真空传播量纲及所有距离的读数误差',()=>{
 for(let d=0;d<=1200;d++){
  const [time]=values('delay',d);near(time*300,d,.151);
  // The lesson approximates c as 300 m/μs. Allow 3 ns over 1200 m plus rounding.
  near(time,d*1e6/299792458,.00351);
 }
});
test('球面角盈与球面三角形面积一致',()=>{
 for(let theta=1;theta<180;theta++){
  const [sum,excess]=values('sphere',theta);
  const area=2*Math.PI*(theta/360);
  near(excess*Math.PI/180,area,1e-12);assert.equal(sum-excess,180);
 }
});
test('弱场号差、源项与球外高斯通量',()=>{
 const c=db.get('L6-11'),s=c.steps[0];
 for(const x of ['x⁰ = ct','(+, −, −, −)','1 + 2Φ/c²','2∇²Φ/c²','ρc²','8πG/c⁴','4πGρ'])assert.ok(s.includes(x));
 for(let n=1;n<=10;n++){
  const [g]=values('gravity',n);
  near(g*4*Math.PI*n*n,4*Math.PI,4*Math.PI*n*n*.000051);
 }
});
test('平移后顶点映射回零点，左右方向与符号一致',()=>{
 for(let n=-30;n<=30;n++){
  const [x,y]=values('shift',n);near((x-n/10)**2,y,1e-12);
  if(n)assert.ok(LandauExperiments.render('shift',n)[1].includes(n>0?'向右':'向左'));
 }
});
