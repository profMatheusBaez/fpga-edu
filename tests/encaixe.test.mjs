import test from 'node:test';
import assert from 'node:assert/strict';
import { arranjos, letraQueCabe, linhasDoTexto, melhor, porOps, resolver } from '../dist/circuitos/encaixe.js';

const palavra = n => ({ n, m: n, h: 1.2, quebra: true });
const ops = (...ns) => ({ nome: 'pops', tipo: 'ops', itens: ns.map(n => ({ par: palavra(n), fig: null })) });
const comFig = (...ns) => ({ nome: 'pops', tipo: 'ops', itens: ns.map(n => ({ par: palavra(n), fig: { w: 500, h: 190 } })) });
const cena = { nome: 'cena', tipo: 'fixa', w: 740, h: 393 };
const TELAS = [[1800, 640], [1270, 390], [960, 540], [370, 560]];

test('a letra é a maior que cabe', () => {
  const f = letraQueCabe([palavra(5)], 400, 200, 999);
  assert.ok(f * 5 <= 400 && f * 5 > 390);
  assert.equal(letraQueCabe([palavra(5)], 4000, 2000, 90), 90);
  assert.equal(linhasDoTexto({ n: 10, m: 3, h: 1.2 }, 50, 300), 2);
});

test('nada sai da tela nem fica em cima de outra coisa', () => {
  for (const [W, H] of TELAS) for (const cxs of [[ops(1, 1)], [ops(5, 6, 9)], [comFig(2, 2)], [cena, ops(1, 1)], [cena, ops(8, 9, 10)], [cena, cena, ops(3, 3)]]) {
    const { caixas } = melhor(cxs, W, H);
    caixas.forEach((c, i) => {
      assert.ok(c.x >= -1 && c.y >= -1 && c.x + c.w <= W + 1 && c.y + c.h <= H + 1, `fora da tela ${W}x${H}`);
      caixas.slice(i + 1).forEach(o => assert.ok(Math.min(c.x + c.w, o.x + o.w) - Math.max(c.x, o.x) < 1 || Math.min(c.y + c.h, o.y + o.h) - Math.max(c.y, o.y) < 1, `sobrepõe ${W}x${H}`));
    });
  }
});

test('AND ou OR: os dois cartões ocupam a largura do monitor', () => {
  const [o] = melhor([comFig(2.2, 1.5)], 1800, 640).caixas;
  assert.equal(o.cols, 2); assert.ok(o.w > 1500, `largura ${o.w}`);
});

test('no celular a cena fica em cima e as respostas embaixo', () => {
  const [c, o] = melhor([cena, ops(8, 9)], 370, 560).caixas; assert.ok(o.y >= c.y + c.h);
});

test('manter o arranjo escolhido dá o mesmo resultado', () => {
  const cxs = [cena, ops(3, 3)], a = melhor(cxs, 1800, 640), b = resolver(cxs, 1800, 640, a.no, a.ops);
  assert.deepEqual(a.caixas, b.caixas); assert.equal(arranjos(3).length, 6); assert.ok(porOps(cxs[1], 2, 600, 300, 1).letra > 40);
});
