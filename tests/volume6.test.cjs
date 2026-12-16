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
test('L5-02 · 高斯制电荷单位',()=>check('L5-02',n=>100/(n*n),1,0,'0.25'));
test('L5-03 · 电场叠加',()=>check('L5-03',n=>(10-n)/10,2,0,'合场 0'));
test('L5-04 · 球面电通量',()=>check('L5-04',n=>4*Math.PI,1,0,'12.5664'));
test('L5-05 · 有向磁通量',()=>check('L5-05',n=>Math.sin((90-n)*Math.PI/180),0,1,'磁通 0.5'));
test('L5-06 · 位移电流',()=>check('L5-06',n=>Math.min(n*n/100,1),1,0,'占比 0.25'));
test('L5-07 · 法拉第感应定律',()=>check('L5-07',n=>Math.cos((90-n)*Math.PI/180),0,2,'电动势 1'));
test('L5-08 · 麦克斯韦方程的相容性',()=>check('L5-08',n=>(n+10)/10,1,2,'残差 0'));
test('L5-09 · 平面波的横向场',()=>check('L5-09',n=>(1+Math.cos(n*Math.PI/90))/2,0,1,'能流比 0.5'));
test('L5-10 · 坡印廷矢量',()=>check('L5-10',n=>n*n/100,1,2,'能流比 4'));
test('L5-11 · 高斯制规范变换',()=>check('L5-11',n=>1+n/10,0,1,'标势项 2'));
test('L5-12 · 洛伦兹规范',()=>check('L5-12',n=>(n+10)/10,0,1,'洛伦兹残差 0'));
test('L5-13 · 载流子漂移',()=>check('L5-13',n=>10/n,2,0,'速率比 0.5'));
test('L5-14 · 圆环轴向场',()=>check('L5-14',n=>(100/(100+n*n))**1.5,1,2,'磁场比 0.3536'));
test('L5-15 · 导体内的环流',()=>check('L5-15',n=>n<=10?n/10:10/n,2,0,'场强比 0.5'));
test('L5-16 · 自感储能',()=>check('L5-16',n=>n**2/100,0,1,'储能比 4'));
test('L5-17 · 推迟时刻',()=>check('L5-17',n=>(50-n)/10,2,0,'源时刻 2'));
test('L5-18 · 偶极辐射角分布',()=>check('L5-18',n=>(1-Math.cos(n*Math.PI/90))/2,1,2,'功率比 0.25'));
test('L5-19 · 电磁场不变量',()=>check('L5-19',n=>-n/Math.sqrt(100-n*n),0,1,'磁场分量 −0.75'));
test('L5-20 · 自由场拉格朗日密度',()=>check('L5-20',n=>(100-n*n)/100,1,2,'场项 0'));
test('L5-21 · 能量输运比',()=>check('L5-21',n=>(100-n*n)/(100+n*n),0,1,'能流比 0'));
test('L5-22 · 拉莫尔平均功率',()=>check('L5-22',n=>n**4/10000,1,0,'功率比 16'));
test('L5-23 · 相对论性辐射束射',()=>check('L5-23',n=>1/n,2,1,'半角约 0.1'));
