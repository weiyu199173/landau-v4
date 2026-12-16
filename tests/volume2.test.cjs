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
