import { ALL_GEN as GEN } from '../js/engine/registry.js';
import assert from 'node:assert';
for (const [k, g] of Object.entries(GEN)) for (const s of [0.6, 1, 1.6]) {
  for (let i = 0; i < 300; i++) {
    const t = g(s);
    assert(t.steps.length > 0, k);
    const vis = typeof t.visual === 'function' ? [0, ...t.steps.map((_, j) => j + 1)].map(j => t.visual(j)).join('') : t.visual;
    for (const st of t.steps) {
      const txt = JSON.stringify(st) + vis;
      assert(!/undefined|NaN|Infinity|null/.test(txt), `${k} ${s}: ${txt.slice(0, 300)}`);
      if (st.input === 'choice') {
        assert.equal(st.choices.length, 4, k);
        assert.equal(new Set(st.choices).size, 4, k + ' dup ' + st.choices);
        assert(st.choices.includes(st.a), k);
      } else assert(/^−?\d+$/.test(st.a), `${k} keypad answer ${st.a}`);
    }
  }
}
// pisemne: poprawność wyników
import { addTask, subTask, mulTask, divTask } from '../js/engine/column.js';
const join = t => t.steps.map(s => s.a).reverse().join('');
assert.equal(+join(addTask(958, 67)), 1025);
assert.equal(+join(subTask(1203, 457)), 746);
assert.equal(+join(mulTask(487, 6)), 2922);
assert.equal(divTask(2436, 6).steps.map(s => s.a).join(''), '406');
console.log('tasks OK');
