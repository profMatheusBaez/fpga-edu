import test from 'node:test';
import assert from 'node:assert/strict';
import { novaTroca, certaTroca, responderTroca } from '../dist/circuitos/troca.js';
import { MODULO_SUB } from '../dist/circuitos/licoes-numeros2.js';

const valor = (bits) => bits.reduce((s, v) => s * 2 + v, 0);

test('toda subtração de até 5 bits chega ao resultado certo, e trocar nunca muda o total', () => {
  for (let n = 1; n <= 5; n++) for (let a = 0; a < 2 ** n; a++) for (let b = 0; b <= a; b++) {
    const st = novaTroca(a, b, n);
    for (let k = 0; st.fase !== 'fim'; k++) {
      assert.ok(k < 60, `${a} − ${b} não termina`);
      assert.ok(responderTroca(st, certaTroca(st)));
      assert.equal(valor(st.topo), a);
      assert.ok(st.topo.every(v => v >= 0 && v <= 2));
      // as moedas desenhadas acompanham o número de cada casa
      st.moedas.forEach((m, j) => assert.equal(m.filter(x => x !== 'foi').length, st.topo[j]));
    }
    assert.equal(valor(st.res), a - b, `${a} − ${b}`);
  }
});

test('resposta errada não avança a conta', () => {
  const st = novaTroca(2, 1, 2);
  assert.equal(responderTroca(st, 'tirar'), false);
  assert.equal(st.erro, true); assert.equal(st.fase, 'pergunta'); assert.deepEqual(st.topo, [1, 0]);
  assert.equal(responderTroca(st, 'trocar'), true);
  assert.equal(st.erro, false); assert.deepEqual(st.topo, [0, 2]);
});

test('100 − 001 precisa de duas trocas', () => {
  const st = novaTroca(4, 1, 3);
  responderTroca(st, 'trocar'); assert.deepEqual(st.topo, [0, 2, 0]); assert.equal(certaTroca(st), 'trocar');
  responderTroca(st, 'trocar'); assert.deepEqual(st.topo, [0, 1, 2]); assert.equal(certaTroca(st), 'tirar');
});

test('as contas da lição de subtrair são válidas', () => {
  const contas = MODULO_SUB.fases.flatMap(f => f.telas).filter(t => t.tipo === 'troca');
  assert.ok(contas.length >= 9);
  contas.forEach(t => novaTroca(t.a, t.b, t.n));
});
