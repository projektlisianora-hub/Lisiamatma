import * as E from '../js/engine/expr.js';
import assert from 'node:assert';
const run = s => { let t = E.parse(s); while (!E.isDone(t)) t = E.applyOp(t, E.validOps(t)[0]); return t[0].v; };
assert.equal(run('2 + 3 × 4'), 14);
assert.equal(run('20 : 4 × 5'), 25);
assert.equal(run('18 − (2 + 4) × 2 : 3'), 14);
assert.equal(run('10 − 3 + 2'), 9);
assert.equal(run('(2 + 3) × (4 + 1)'), 25);
assert.deepEqual(E.validOps(E.parse('2 × 3 + 4 × 5')), [1, 5]);
assert.deepEqual(E.validOps(E.parse('10 − 3 + 2')), [1]);
assert.deepEqual(E.validOps(E.parse('12 : 3 × 2')), [1]);
assert.deepEqual(E.validOps(E.parse('2 × (3 + 4)')), [4]);
console.log(E.whyWrong(E.parse('2 + 3 × 4'), 1));
for (const lv of Object.keys(E.LEVELS)) {
  const t0 = Date.now();
  for (let k = 0; k < 200; k++) {
    const t = E.generate(lv);
    assert(E.LEVELS[lv].test(t), lv);
    const ch = E.choices(t, E.validOps(t)[0]); assert.equal(new Set(ch).size, 4);
  }
  console.log(lv, (Date.now()-t0)+'ms', [1,2,3,4].map(()=>E.toText(E.generate(lv))).join('  |  '));
}
console.log('OK');
