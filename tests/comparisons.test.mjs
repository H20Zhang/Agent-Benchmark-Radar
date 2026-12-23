// Run with Node 22.7+ using node --test tests/comparisons.test.mjs
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {buildComparisons,comparisonData} from '../explorer/comparisons.js';

function fixture() {
  const directory = ids => ({
    records:new Map(ids.map(id=>[id,{id,name:id,results:new Map([['task',{}],['cost',{}]])}]))
  });
  const dirs={models:directory(['x','y','z']),methods:directory(['a-mem','b','c'])};
  const entry=(model_id,method_name,score)=>({model_id,method_name,score});
  const task=(id,direction,entries)=>({id,eval:{primary_track:{direction,entries}}});
  buildComparisons([
    task('task','higher', [
      entry('x','AMem',55), entry('x','A-Mem',48), entry('x','B',40),
      entry('y','A-Mem',30), entry('y','B',85), entry('z','B',96),
      entry(null,'AMem',98), entry(null,'B',99),
      entry('x','Unknown',100), entry('y','Unknown',100), entry('y','C',null),
    ]),
    task('cost','lower', [
      entry('x','B',8), entry('x','B',0), entry('y','B',1),
      entry('x','C',9), entry('y','C',2), entry('z','C',3),
    ]),
  ],dirs);
  return (tab,ids,control='same',bm=null,choosing=false)=>comparisonData(
    dirs[tab],ids.map(id=>dirs[tab].records.get(id)),control,id=>!bm||id===bm,choosing
  );
}

test('match methods by base before selecting best scores and reject missing models',()=>{
  const compare=fixture();
  const {rows,options}=compare('methods',['a-mem','b'],'same','task');
  assert.deepEqual([...options],[['x',1],['y',1]]);
  assert.deepEqual(rows.filter(r=>r.filled===2).map(r=>[r.key,r.entries.get('a-mem').score,r.entries.get('b').score]),
    [['x',55,40],['y',30,85]]);
  const fixed=compare('methods',['a-mem','b'],'x','task');
  assert.equal(fixed.rows.length,1);
  assert.equal(fixed.rows[0].entries.get('b').score,40);
});

test('pin a method across benchmarks and respect lower-is-better and zero',()=>{
  const {rows,options}=fixture()('models',['x','y'],'b');
  assert.deepEqual([...options],[['a-mem',1],['b',2],['c',1]]);
  assert.deepEqual(rows.map(r=>[r.id,r.entries.get('x').score,r.entries.get('y').score]),
    [['task',40,85],['cost',0,1]]);
});

test('candidate overlap counts benchmarks once and requires a single shared setup',()=>{
  const compare=fixture();
  const {candidates}=compare('models',['x'],'same','task');
  assert.deepEqual([...candidates.get('y').shared],['task']);
  const trio=compare('models',['x','y','z'],'same','task');
  assert.deepEqual([...trio.options],[['b',1]]);
  const sparse=compare('methods',['a-mem','b'],'z','task');
  assert.equal(sparse.rows[0].filled,1);
  assert.equal(sparse.rows[0].entries.has('a-mem'),false);
  assert.equal(compare('models',['x','y'],'any').rows.length,0);
});

test('picker excludes a method that only has results on a unique base',()=>{
  const compare=fixture();
  const lonely=compare('methods',[],'z','task',true);
  assert.equal(lonely.candidates.size,0);
  const paired=compare('methods',['a-mem'],'same','task',true);
  assert.equal(paired.candidates.get('b').results.get('task').score,85);
});

test('setup hints follow the shared benchmarks after changing filters or adding a column',()=>{
  const compare=fixture();
  const all=compare('models',['x','y']);
  assert.equal(all.options.get('a-mem'),1);
  assert.equal(all.examples.get('a-mem'),'task');
  const cost=compare('models',['x','y'],'same','cost');
  assert.equal(cost.examples.get('b'),'cost');
  assert.equal(cost.examples.has('a-mem'),false);
  const trio=compare('models',['x','y','z'],'same','task');
  assert.deepEqual([...trio.examples],[['b','task']]);
});
