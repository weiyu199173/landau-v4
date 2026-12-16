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
test('L3-03 · 复积分的路径依赖',()=>check('L3-03',n=>-n/30,0,1,'虚部 -0.3333'));
test('L3-04 · 洛朗展开的环域',()=>check('L3-04',n=>Math.min(n/10,10/n),1,0,'负幂'));
test('L3-05 · 留数定理',()=>check('L3-05',n=>n<5?0:n<12?2:1,1,2,'留数和 2'));
test('L3-06 · 凯莱变换',()=>check('L3-06',n=>(n-10)/(n+10),0,1,'实部 0'));
test('L3-07 · 吉布斯现象',()=>check('L3-07',n=>4/Math.PI*Array.from({length:n},(_,i)=>Math.sin((i+.5)*Math.PI/n)/(2*i+1)).reduce((a,b)=>a+b,0),2,0,'峰值'));
test('L3-08 · 矩形脉冲的频谱',()=>check('L3-08',n=>10*Math.PI/n,1,2,'3.1416'));
test('L3-09 · 矩形卷积',()=>check('L3-09',n=>Math.max(0,2-Math.abs(n)/10),0,1,'1.5'));
test('L3-10 · 拉普拉斯收敛域',()=>check('L3-10',n=>10/(n-10),1,2,'总面积 1'));
test('L3-11 · 热方程的傅里叶模式',()=>check('L3-11',n=>Math.exp(-(n**2)/4),1,2,'0.3679'));
test('L3-12 · 频率混叠',()=>check('L3-12',n=>Math.min(n%8,8-n%8),2,0,'折回 1'));
test('L3-13 · 二阶方程的判别式',()=>check('L3-13',n=>-n/10,2,0,'椭圆型'));
test('L3-14 · 达朗贝尔解',()=>check('L3-14',n=>Math.max(0,10-n)/10,0,1,'中心 0'));
test('L3-15 · 热传导的模态叠加',()=>check('L3-15',n=>Math.exp(-n/10)-.5*Math.exp(-.9*n),1,2,'0.601'));
test('L3-16 · 圆盘调和延拓',()=>check('L3-16',n=>1/(2**n),0,1,'0.25'));
test('L3-17 · 本征函数正交性',()=>check('L3-17',n=>n===1?Math.PI/2:0,1,0,'内积 0'));
test('L3-18 · 一维格林函数',()=>check('L3-18',n=>n*(100-n)/10000,2,1,'0.1875'));
test('L3-19 · 勒让德多项式的奇偶性',()=>check('L3-19',n=>[1,0,-.5,0,.375,0,-.3125,0,35/128][n],0,2,'赤道值 -0.5'));
test('L3-20 · 谐振子的节点',()=>check('L3-20',n=>n,1,0,'节点数 2'));
test('L3-21 · 拉普拉斯渐近法',()=>check('L3-21',n=>n**(-.5),0,1,'半宽 0.5'));
test('L3-22 · 瑞利商',()=>check('L3-22',n=>1+3*n*n/(100+n*n),1,2,'上界 1.6'));
test('L3-23 · 驻波的场能量',()=>check('L3-23',n=>(1-Math.cos(n*Math.PI/90))/2,2,0,'动能 50%'));
