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
