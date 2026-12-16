const test=require('node:test'),assert=require('node:assert/strict');
require('../v4/courses');require('../v4/experiments');
function check(key,reference,pre,post,expect){
 const c=LandauCourses.find(x=>x.key===key);
 assert.deepEqual([c.correct,c.right],[pre,post]);
 for(let n=c.min;n<=c.max;n++){
  const [svg,text]=LandauExperiments.render(c.model,n);
  if(n===c.init)assert.ok(text.includes(expect),text+" vs "+expect);
  const val=Number(svg.match(/data-value="([^"]+)"/)[1]);
  const target=reference(n);
  assert.ok(Math.abs(val-target)<=1e-7*Math.max(1,Math.abs(target)),key+' '+n+' '+val+' vs '+target);
  assert.ok(text.length>4&&svg.includes('<text'));
 }
}
test('L2-02 · 含时坐标',()=>check('L2-02',n=>(20+n)/10,1,0,'地面速度 1'));
test('L2-03 · 回复方向',()=>check('L2-03',n=>1-2*Math.sin(n/200)**2,2,1,'回复 0.5403'));
test('L2-04 · 欧拉–拉格朗日方程',()=>check('L2-04',n=>-n/5,1,2,'加速度 -2'));
test('L2-05 · 旋转圆环的平衡',()=>check('L2-05',n=>Math.acos(1/Math.max(1,n*n/100))*180/Math.PI,0,1,'75.5225'));
test('L2-06 · 固定时刻的变分',()=>check('L2-06',n=>n*.1,1,0,'位置差 0.5'));
test('L2-07 · 作用量驻值',()=>check('L2-07',n=>(Math.PI**2-(n/10)**2)/(4*n/10),2,1,'-0.3831'));
test('L2-08 · 变分基本引理',()=>check('L2-08',n=>n/300,0,1,'0.0333'));
test('L2-09 · 显含时间与能量',()=>check('L2-09',n=>n/5,1,2,'功率 2'));
test('L2-10 · 面积速度',()=>check('L2-10',n=>40/n,2,0,'横向速度 2'));
test('L2-11 · 约束反力',()=>check('L2-11',n=>10+n*n/200,1,2,'张力 12'));
test('L2-12 · 滚动的路径依赖',()=>check('L2-12',n=>n*.4,1,0,'多转 6'));
test('L2-13 · 瞬时角速度合成',()=>check('L2-13',n=>2*Math.cos(n*Math.PI/360),2,1,'1.4142'));
test('L2-14 · 惯量张量的主轴',()=>check('L2-14',n=>Math.atan2(Math.sin(n*Math.PI/180)*Math.cos(n*Math.PI/180),1+Math.sin(n*Math.PI/180)**2)*180/Math.PI,1,2,'18.4349'));
test('L2-15 · 勒让德变换',()=>check('L2-15',n=>n*n/400,0,1,'哈密顿量 1'));
test('L2-16 · 谐振子相轨道',()=>check('L2-16',n=>Math.cos((90+n)*Math.PI/180),1,0,'动量 -1'));
test('L2-17 · 含时约束下的哈密顿量',()=>check('L2-17',n=>n*n/100,2,1,'差值 1'));
test('L2-18 · 刘维尔定理',()=>check('L2-18',n=>1,1,2,'面积 1'));
test('L2-19 · 作用量变量',()=>check('L2-19',n=>n/20,0,1,'作用量 1'));
