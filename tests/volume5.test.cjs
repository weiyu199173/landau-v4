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
test('L4-02 · 同时性的相对性',()=>check('L4-02',n=>-n/Math.sqrt(100-n*n),1,0,'-0.75'));
test('L4-03 · 光钟与时间膨胀',()=>check('L4-03',n=>10/Math.sqrt(100-(n/10)**2),1,2,'1.25'));
test('L4-04 · 纵向长度收缩',()=>check('L4-04',n=>Math.sqrt(100-n*n/100),1,2,'长度 6'));
test('L4-05 · 洛伦兹变换',()=>check('L4-05',n=>(30-5*n)/Math.sqrt(100-n*n),0,1,'位置 0'));
test('L4-06 · 共线速度合成',()=>check('L4-06',n=>(5*n+30)/(50+3*n),1,0,'0.8824'));
test('L4-07 · 光锥与因果性',()=>check('L4-07',n=>4-n*n/100,2,1,'类空'));
test('L4-08 · 指标升降',()=>check('L4-08',n=>(30-n)*(30+n)/100,1,2,'自内积 -7'));
test('L4-09 · 四维速度的归一化',()=>check('L4-09',n=>n/Math.sqrt(10000-n*n),0,1,'1.3333'));
test('L4-10 · 质壳关系',()=>check('L4-10',n=>Math.sqrt(100+n*n)/10,1,0,'总能 1.4142'));
test('L4-11 · 对称辐射的质量变化',()=>check('L4-11',n=>(100-n)/100,2,1,'剩余质量 0.8'));
test('L4-12 · 完全非弹性碰撞',()=>check('L4-12',n=>200/Math.sqrt(10000-n*n),0,1,'合体质量 2.5'));
test('L4-13 · 恒定固有加速度',()=>check('L4-13',n=>n/Math.sqrt(100+n*n),1,2,'0.7071'));
test('L4-14 · 横向场变换',()=>check('L4-14',n=>-n/Math.sqrt(10000-n*n),2,0,'电场 -0.75'));
test('L4-15 · 电荷不变性',()=>check('L4-15',n=>100/Math.sqrt(10000-n*n),0,1,'密度比 1.6667'));
test('L4-16 · 规范自由',()=>check('L4-16',n=>-n/10,1,2,'矢势项 -1'));
test('L4-17 · 电磁场分类',()=>check('L4-17',n=>(10-n)*(10+n)/100,1,0,'磁型'));
test('L4-18 · 局域电荷守恒',()=>check('L4-18',n=>(10-n)/10,2,0,'变化率 0'));
test('L4-19 · 自由粒子作用量的低速极限',()=>check('L4-19',n=>(n/100)**2/(1+Math.sqrt(1-(n/100)**2)),1,2,'精确 0.2'));
test('L4-20 · 运动流体的能量密度',()=>check('L4-20',n=>(1+(n/100)**2/3)/(1-(n/100)**2),0,1,'能量密度 1.75'));
test('L4-21 · 拉莫尔公式',()=>check('L4-21',n=>n*n/100,2,0,'功率比 4'));
test('L4-22 · 相对论流体的惯性',()=>check('L4-22',n=>10/(10+n),1,2,'0.6667'));
test('L4-23 · 系统不变质量',()=>check('L4-23',n=>4,1,0,'系统质量 4'));
