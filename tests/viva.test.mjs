import test from 'node:test';
import assert from 'node:assert/strict';
import { novaViva, mexerViva, venceuViva, responderViva, avancarViva, dicaViva, desenharViva, tabelaViva, entsDe, linhaDe } from '../dist/circuitos/viva.js';
import { MODULO_TAB3 } from '../dist/circuitos/licoes-tabela.js';

const telas = MODULO_TAB3.fases.flatMap(f => f.telas).filter(t => t.tipo === 'viva');

test('ida e volta entre linha e entradas', () => { for (let r = 0; r < 8; r++) assert.equal(linhaDe(entsDe(r, 3)), r); });

test('toda tela viva da lição chega ao fim seguindo a dica ou a regra', () => {
  assert.ok(telas.length >= 8);
  for (const t of telas) {
    const st = novaViva(t); let k = 0;
    assert.equal(venceuViva(t, st), false, 'a tela não pode começar vencida');
    while (!venceuViva(t, st)) {
      assert.ok(k++ < 30, 'a tela não termina');
      assert.match(desenharViva(t, st, { clicavel: true }), /^<svg/); assert.match(tabelaViva(t, st), /vtab/);
      if (t.modo === 'linha') { assert.ok(t.instr(st.ents) && t.porque(st.ents)); assert.ok(responderViva(t, st, t.f(st.ents))); avancarViva(t, st); }
      else mexerViva(t, st, dicaViva(t, st));
    }
    if (t.modo !== 'mexer') assert.equal(st.prontas.size, 2 ** t.n);
  }
});

test('resposta errada não preenche a linha', () => {
  const t = telas.find(x => x.modo === 'linha'), st = novaViva(t), antes = st.prontas.size;
  assert.equal(responderViva(t, st, 1 - t.f(st.ents)), false);
  assert.equal(st.erro, true); assert.equal(st.prontas.size, antes); assert.equal(st.i, 0);
});

test('jeito repetido não conta duas vezes', () => {
  const t = telas.find(x => x.modo === 'descobrir'), st = novaViva(t);
  mexerViva(t, st, 2); mexerViva(t, st, 2); mexerViva(t, st, 2);
  assert.equal(st.prontas.size, 2); assert.equal(st.repetidos, 2);
});

test('telas "traduz": todo símbolo certo está entre as opções', async () => {
  const L = await import('../dist/circuitos/licoes-tabela.js');
  for (const u of [L.MODULO_EXPR, L.MODULO_C2E, L.MODULO_E2C]) for (const f of u.fases) for (const t of f.telas) {
    if (t.tipo !== 'traduz') continue;
    for (const [, s] of t.frase) assert.ok(t.ops.includes(s), `${u.id}: falta ${s}`);
    assert.equal(new Set(t.ops).size, t.ops.length);
  }
});

test('módulo 6: pedidos chamados de gêmeos dão a mesma resposta em todos os jeitos', async () => {
  const L = await import('../dist/circuitos/licoes-simplificar.js');
  let vistos = 0;
  for (const u of [L.MODULO_GEMEOS, L.MODULO_REGRAS, L.MODULO_DEMORGAN]) for (const f of u.fases) for (const t of f.telas) {
    const ped = t.cenaOp?.pedidos; if (!ped || ped.length < 2 || /Não são/.test(t.ok)) continue;
    vistos++;
    for (let r = 0; r < 2 ** t.n; r++) { const e = entsDe(r, t.n); assert.equal(ped[0].f(e), ped[1].f(e), `${u.id}: ${ped[0].e} e ${ped[1].e}`); assert.equal(ped[0].f(e), t.f(e)); }
  }
  assert.ok(vistos >= 8);
  // no mapa, o grupo pedido é exatamente o conjunto de casas com 1
  for (const f of L.MODULO_KARNAUGH.fases) for (const t of f.telas) if (t.modo === 'agrupar') assert.deepEqual([...t.grupo].sort((a, b) => a - b), Array.from({ length: 2 ** t.n }, (_, r) => r).filter(r => t.f(entsDe(r, t.n))));
});
