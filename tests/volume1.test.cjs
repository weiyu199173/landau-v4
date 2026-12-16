const test=require('node:test'),assert=require('node:assert/strict');
require('../v4/courses');require('../v4/experiments');
function check(key,reference,pre,post){
 const c=LandauCourses.find(x=>x.key===key);
 assert.deepEqual([c.correct,c.right],[pre,post]);
 for(let n=c.min;n<=c.max;n++){
  const [svg,text]=LandauExperiments.render(c.model,n);
  const val=Number(svg.match(/data-value="([^"]+)"/)[1]);
  const target=reference(n);
  assert.ok(Math.abs(val-target)<=1e-7*Math.max(1,Math.abs(target)),key+' '+n+' '+val+' vs '+target);
  assert.ok(text.length>4&&svg.includes('<text'));
 }
}
test('L0-06 · 两条直线什么时候不相交',()=>check('L0-06',n=>(10-n)/10,1,2));
test('L0-08 · 每公里 2.4 元',()=>check('L0-08',n=>n<=30?10:2.8+.24*n,2,0));
test('L0-09 · 最高点在对称轴上',()=>check('L0-09',n=>n<20?2*n-n*n/20:20,1,0));
test('L0-10 · 距离加倍，效应四分之一',()=>check('L0-10',n=>40000/(n*n),1,2));
test('L0-11 · 底数固定，指数在变',()=>check('L0-11',n=>Math.pow(2,n)/(n*n),2,0));
test('L0-12 · 直角三角形的三把尺',()=>check('L0-12',n=>n/7.5,1,2));
test('L0-13 · 把角放到圆上',()=>check('L0-13',n=>Math.sin((90-n)*Math.PI/180),0,1));
test('L0-14 · 一条曲线，两个方向',()=>check('L0-14',n=>(Math.cos(n*Math.PI/180)+Math.sin(n*Math.PI/180))/Math.sqrt(2),2,0));
test('L0-15 · 一列波，四个字母',()=>check('L0-15',n=>Math.sqrt(25+24*Math.cos(n*Math.PI/180)),1,2));
test('L0-16 · 一条公式，所有三角形',()=>check('L0-16',n=>1+48*Math.sin(n*Math.PI/360)**2,0,1));
test('L0-17 · 把位置写成两个数',()=>check('L0-17',n=>Math.sqrt(n*n/100+16),1,2));
test('L0-18 · 一个焦点，一条准线',()=>check('L0-18',n=>5+3*Math.cos(n*Math.PI/180),0,1));
test('L0-19 · 用两个数描述整条曲线',()=>check('L0-19',n=>6*Math.cos((90-n)*Math.PI/180),1,0));
test('L0-20 · 有方向的量',()=>check('L0-20',n=>100*Math.sin((90-n)*Math.PI/180),2,1));
test('L0-21 · 换个方向看同一个箭头',()=>check('L0-21',n=>5*Math.cos(Math.atan2(4,3)-n*Math.PI/180),1,0));
test('L0-22 · 顺着多少，绕着多少',()=>check('L0-22',n=>1000*Math.sin((90-n)*Math.PI/180),2,0));
test('L0-23 · 里程表与指针',()=>check('L0-23',n=>n<=40?2:160/n-2,0,1));
test('L0-24 · 九成的错在漏画一个力',()=>check('L0-24',n=>600+6*n,2,1));
test('L0-25 · 只看两头的账',()=>check('L0-25',n=>Math.sqrt(2*n),1,2));
test('L0-26 · 两本账，各管一段',()=>check('L0-26',n=>(40+n)/30,1,0));
test('L0-27 · 箭头一直在转',()=>check('L0-27',n=>n*n/800,1,2));
test('L0-28 · 影子在来回走',()=>check('L0-28',n=>2*Math.sin(Math.PI/2+n*Math.PI/200),2,0));
test('L0-29 · 鼓包往前跑',()=>check('L0-29',n=>1/(n/12),0,2));
test('L0-30 · 单位先开口',()=>check('L0-30',n=>Math.PI*Math.sqrt(n/250),1,2));
