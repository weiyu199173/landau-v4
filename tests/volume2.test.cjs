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
test('L1-02 · 在哪儿断，就在哪儿补',()=>check('L1-02',n=>Math.abs(n-20)/10,1,2,'未接上'));
test('L1-04 · 四则运算的导数账本',()=>check('L1-04',n=>5+0.4*n,2,0,'合计 13'));
test('L1-05 · 再导一次',()=>check('L1-05',n=>6*n/10,0,1,'二阶 −6'));
test('L1-06 · 山顶在哪儿',()=>check('L1-06',n=>4*(n/10)**3,2,0,'金线斜率 0'));
test('L1-07 · 用多项式冒充一切',()=>check('L1-07',n=>Array.from({length:n+1},(_,i)=>i).reduceRight((s,k)=>1+s/(k+1),0),1,0,'近似 2.5'));
test('L1-08 · 近似值能信到第几位',()=>check('L1-08',n=>n*Math.PI/180-Math.cos((90-n)*Math.PI/180),1,2,'0.023599'));
test('L1-09 · 一直加下去会怎样',()=>check('L1-09',n=>1-1/2**n,2,1,'0.9375'));
test('L1-10 · 幂级数：半径之内才算数',()=>check('L1-10',n=>n===10?12:(1-(n/10)**12)/(1-n/10),0,2,'交替'));
test('L1-11 · 原函数与不定积分',()=>check('L1-11',n=>(40+n)/10,0,2,'5 m'));
test('L1-12 · 定积分与微积分基本定理',()=>check('L1-12',n=>(n+1)*(2*n+1)/(6*n*n),1,2,'0.4688'));
test('L1-13 · 换元积分法',()=>check('L1-13',n=>Math.cos(Math.PI/2-n*n/10000),0,1,'0.8415'));
test('L1-14 · 分部积分法',()=>check('L1-14',n=>(n/10-1)*Math.exp(n/10)+1,2,0,'积分 1'));
test('L1-15 · 定积分的应用：面积、功、平均值',()=>check('L1-15',n=>(n/100)**2*(.5-n/300),1,0,'0.0833'));
test('L1-16 · 反常积分与 Γ 函数',()=>check('L1-16',n=>(n-1)/n,2,1,'0.75'));
test('L1-17 · 多元函数、偏导数与梯度',()=>check('L1-17',n=>5*Math.cos(n*Math.PI/180-Math.atan2(4,3)),1,2,'坡度 4'));
test('L1-18 · 全微分与链式法则',()=>check('L1-18',n=>3*n*n/100,0,1,'总变化率 3'));
test('L1-19 · 多重积分',()=>check('L1-19',n=>Math.PI*((n/10+1)**2-(n/10)**2),2,0,'9.4248'));
test('L1-20 · 曲线积分、路径无关与 Green 公式',()=>check('L1-20',n=>n*.01,1,1,'折线功 0.5'));
test('L1-21 · 曲面积分、通量与散度',()=>check('L1-21',n=>6*Math.sin((90-n)*Math.PI/180),1,0,'通量 3'));
test('L1-22 · 积分号下求导与含参积分',()=>check('L1-22',n=>3*n/10,2,1,'变化率 3'));
test('L1-23 · 分离变量与三类解',()=>check('L1-23',n=>n/(10*Math.E),1,2,'0.7358'));
test('L1-24 · 一阶线性方程与积分因子',()=>check('L1-24',n=>(2*Math.E+n/10-2)/Math.E,0,1,'2.7358'));
test('L1-25 · 二阶常系数线性方程',()=>check('L1-25',n=>Math.sqrt(100+n*n)/10,2,0,'振幅 1.4142'));
test('L1-26 · 阻尼振动、受迫振动与共振',()=>check('L1-26',n=>1/Math.sqrt(1-1.84*(n/100)**2+(n/100)**4),0,2,'振幅 2.5'));
test('L1-27 · 复数与欧拉公式',()=>check('L1-27',n=>Math.sin((90-n)*Math.PI/180),1,2,'实部 0.5'));
test('L1-28 · 综合训练与工具',()=>check('L1-28',n=>(n-20)/10,1,0,'初值偏差 -1'));
