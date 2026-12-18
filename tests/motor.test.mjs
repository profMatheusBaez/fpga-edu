import test from 'node:test';
import assert from 'node:assert/strict';
import {
  TIPOS, criarCircuito, ligar, simular, conferir, combinacoes, paraVerilog, ordem, removerPeca,
  pulso, zerarMemorias, linhaDoTempo,
} from '../dist/circuitos/motor.js';
import { projetoGowin, motivoNaoExporta, zip, crc32 } from '../dist/circuitos/gowin.js';
import { FASES } from '../dist/circuitos/fases.js';
import { pesos, somar, paraBits, verilogBinario, dica } from '../dist/circuitos/binario.js';

const duasChaves = (porta) => {
  const c = criarCircuito([
    { id: 'A', tipo: 'chave' }, { id: 'B', tipo: 'chave' },
    { id: 'G', tipo: porta }, { id: 'L', tipo: 'luz' },
  ]);
  ligar(c, 'A', 'G', 0); ligar(c, 'B', 'G', 1); ligar(c, 'G', 'L', 0);
  return c;
};

test('tabelas-verdade das portas de 2 entradas', () => {
  const esperado = {
    and: [0, 0, 0, 1], or: [0, 1, 1, 1], xor: [0, 1, 1, 0], nand: [1, 1, 1, 0], nor: [1, 0, 0, 0],
  };
  for (const [porta, saidas] of Object.entries(esperado)) {
    const c = duasChaves(porta);
    combinacoes(2).forEach(([a, b], i) => {
      assert.equal(simular(c, { A: a, B: b }).valor.L, saidas[i], `${porta} ${a}${b}`);
    });
  }
});

test('NOT inverte', () => {
  assert.equal(TIPOS.not.calc([0]), 1);
  assert.equal(TIPOS.not.calc([1]), 0);
});

test('combinações seguem a ordem da tabela-verdade', () => {
  assert.deepEqual(combinacoes(2), [[0, 0], [0, 1], [1, 0], [1, 1]]);
  assert.equal(combinacoes(3).length, 8);
});

test('entrada sem fio vale 0 e é marcada como solta', () => {
  const c = criarCircuito([{ id: 'U', tipo: 'um' }, { id: 'G', tipo: 'and' }, { id: 'L', tipo: 'luz' }]);
  ligar(c, 'U', 'G', 0); ligar(c, 'G', 'L', 0);
  const r = simular(c);
  assert.equal(r.valor.L, 0);
  assert.deepEqual(r.soltas, [{ id: 'G', entrada: 1 }]);
});

test('fios inválidos são recusados com explicação', () => {
  const c = criarCircuito([{ id: 'A', tipo: 'chave' }, { id: 'B', tipo: 'chave' }, { id: 'L', tipo: 'luz' }, { id: 'N', tipo: 'not' }]);
  assert.ok(ligar(c, 'A', 'L', 0).ok);
  assert.match(ligar(c, 'B', 'L', 0).motivo, /já tem um fio/);
  assert.match(ligar(c, 'L', 'N', 0).motivo, /não tem pino que envia/);
  assert.match(ligar(c, 'A', 'L', 3).motivo, /não recebe bits/);
});

test('ciclos são impedidos', () => {
  const c = criarCircuito([{ id: 'N1', tipo: 'not' }, { id: 'N2', tipo: 'not' }]);
  assert.ok(ligar(c, 'N1', 'N2', 0).ok);
  assert.match(ligar(c, 'N2', 'N1', 0).motivo, /círculo/);
  assert.deepEqual(ordem(c), ['N1', 'N2']);
});

test('uma saída pode alimentar várias entradas', () => {
  const c = criarCircuito([{ id: 'U', tipo: 'um' }, { id: 'G', tipo: 'and' }, { id: 'L', tipo: 'luz' }]);
  assert.ok(ligar(c, 'U', 'G', 0).ok);
  assert.ok(ligar(c, 'U', 'G', 1).ok);
  ligar(c, 'G', 'L', 0);
  assert.equal(simular(c).valor.L, 1);
});

test('conferir aponta as linhas erradas', () => {
  const c = duasChaves('or');
  const r = conferir(c, { tipo: 'regra', regra: (a, b) => a & b });
  assert.equal(r.ok, false);
  assert.deepEqual(r.tabela.filter(l => !l.certo).map(l => l.bits), [[0, 1], [1, 0]]);
  assert.equal(conferir(c, { tipo: 'regra', regra: (a, b) => a | b }).ok, true);
});

test('conferir avisa quando a luz está sem fio', () => {
  const c = criarCircuito([{ id: 'L', tipo: 'luz' }]);
  assert.match(conferir(c, { tipo: 'acender' }).motivo, /nenhum fio/);
});

test('remover peça apaga os fios dela', () => {
  const c = duasChaves('and');
  removerPeca(c, 'G');
  assert.equal(c.fios.length, 0);
});

test('Verilog gerado', () => {
  const c = duasChaves('and');
  const v = paraVerilog(c);
  assert.match(v, /input\s+wire a/);
  assert.match(v, /input\s+wire b/);
  assert.match(v, /output wire luz/);
  assert.match(v, /assign fio1 = a & b;/);
  assert.match(v, /assign luz = fio1;/);
  assert.match(v, /endmodule$/);
});

test('Verilog com NOT, nomes e constantes', () => {
  const c = criarCircuito([
    { id: 'A', tipo: 'chave', nome: 'armado' }, { id: 'B', tipo: 'chave', nome: 'fechada' },
    { id: 'N', tipo: 'not' }, { id: 'G', tipo: 'and' }, { id: 'L', tipo: 'luz' },
  ]);
  ligar(c, 'B', 'N', 0); ligar(c, 'A', 'G', 0); ligar(c, 'N', 'G', 1); ligar(c, 'G', 'L', 0);
  const v = paraVerilog(c);
  assert.match(v, /assign fio1 = ~fechada;/);
  assert.match(v, /assign fio2 = armado & fio1;/);
  const k = criarCircuito([{ id: 'U', tipo: 'um' }, { id: 'L', tipo: 'luz' }]);
  ligar(k, 'U', 'L', 0);
  assert.match(paraVerilog(k), /assign luz = 1'b1;/);
});

// Cada fase precisa ter solução possível com as peças oferecidas.
const solucoes = {
  'm0-bit-1': c => { add(c, 'um', 'U'); ligar(c, 'U', 'L', 0); },
  'm0-bit-2': c => { ligar(c, 'A', 'L', 0); },
  'm0-not': c => { ligar(c, 'A', 'N', 0); ligar(c, 'N', 'L', 0); },
  'm0-and-1': c => { add(c, 'um', 'U'); ligar(c, 'U', 'G', 0); ligar(c, 'U', 'G', 1); },
  'm0-and-2': c => { ligar(c, 'A', 'G', 0); ligar(c, 'B', 'G', 1); ligar(c, 'G', 'L', 0); },
  'm0-or-1': c => { add(c, 'um', 'U'); ligar(c, 'U', 'G', 0); },
  'm0-or-2': c => { ligar(c, 'A', 'G', 0); ligar(c, 'B', 'G', 1); ligar(c, 'G', 'L', 0); },
  'm0-escolha': c => { add(c, 'and', 'G'); ligar(c, 'A', 'G', 0); ligar(c, 'B', 'G', 1); ligar(c, 'G', 'L', 0); },
  'm0-xor': c => { add(c, 'xor', 'G'); ligar(c, 'A', 'G', 0); ligar(c, 'B', 'G', 1); ligar(c, 'G', 'L', 0); },
  'm0-tres': c => {
    add(c, 'and', 'G1'); add(c, 'and', 'G2');
    ligar(c, 'A', 'G1', 0); ligar(c, 'B', 'G1', 1); ligar(c, 'G1', 'G2', 0); ligar(c, 'C', 'G2', 1); ligar(c, 'G2', 'L', 0);
  },
  'm0-memoria': c => { add(c, 'um', 'U'); ligar(c, 'U', 'M', 0); ligar(c, 'M', 'L', 0); },
  'm0-pisca': c => { add(c, 'not', 'N'); ligar(c, 'M', 'N', 0); ligar(c, 'N', 'M', 0); ligar(c, 'M', 'L', 0); },
  'm0-contador': c => {
    add(c, 'not', 'N'); add(c, 'xor', 'X');
    ligar(c, 'M0', 'N', 0); ligar(c, 'N', 'M0', 0);
    ligar(c, 'M0', 'X', 0); ligar(c, 'M1', 'X', 1); ligar(c, 'X', 'M1', 0);
    ligar(c, 'M0', 'L0', 0); ligar(c, 'M1', 'L1', 0);
  },
  'm0-alarme': c => {
    add(c, 'not', 'N'); add(c, 'and', 'G');
    ligar(c, 'B', 'N', 0); ligar(c, 'A', 'G', 0); ligar(c, 'N', 'G', 1); ligar(c, 'G', 'L', 0);
  },
};
function add(c, tipo, id) { c.pecas.push({ id, tipo, x: 50, y: 50 }); }

test('todas as fases têm solução com as peças da gaveta', () => {
  const ids = new Set();
  for (const f of FASES) {
    if (f.tipo === 'binario') { ids.add(f.id); continue; }
    assert.ok(!ids.has(f.id), 'id repetido ' + f.id); ids.add(f.id);
    assert.ok(solucoes[f.id], 'falta solução de teste para ' + f.id);
    const c = criarCircuito(f.pecas, f.fios);
    const antes = c.pecas.length;
    solucoes[f.id](c);
    const usadas = c.pecas.slice(antes).map(p => p.tipo).sort();
    const sobra = [...f.gaveta];
    for (const t of usadas) {
      const i = sobra.indexOf(t);
      // 0 e 1 são fontes ilimitadas; portas só na quantidade oferecida.
      if (t === 'um' || t === 'zero') { assert.ok(f.gaveta.includes(t), f.id + ' usa ' + t); continue; }
      assert.ok(i >= 0, f.id + ' usa peça que não está na gaveta: ' + t);
      sobra.splice(i, 1);
    }
    const r = conferir(c, f.objetivo);
    assert.ok(r.ok, f.id + ': ' + r.motivo);
  }
});

test('fases sem solução não passam', () => {
  const f = FASES.find(x => x.id === 'm0-and-2');
  const c = criarCircuito(f.pecas, f.fios);
  ligar(c, 'A', 'L', 0);
  assert.equal(conferir(c, f.objetivo).ok, false);
});

const pisca = () => {
  const c = criarCircuito([{ id: 'M', tipo: 'ff' }, { id: 'N', tipo: 'not' }, { id: 'L', tipo: 'luz' }]);
  ligar(c, 'M', 'N', 0); ligar(c, 'N', 'M', 0); ligar(c, 'M', 'L', 0);
  return c;
};

test('memória só muda no pulso e todas mudam juntas', () => {
  const c = criarCircuito([{ id: 'A', tipo: 'ff' }, { id: 'B', tipo: 'ff' }, { id: 'U', tipo: 'um' }]);
  ligar(c, 'U', 'A', 0); ligar(c, 'A', 'B', 0);
  assert.equal(simular(c).valor.A, 0);
  pulso(c);
  // B copiou o valor antigo de A (0), não o novo: atualização simultânea
  assert.deepEqual([c.pecas[0].q, c.pecas[1].q], [1, 0]);
  pulso(c);
  assert.deepEqual([c.pecas[0].q, c.pecas[1].q], [1, 1]);
  zerarMemorias(c);
  assert.equal(simular(c).valor.B, 0);
});

test('laço passando por memória é permitido; laço sem memória não', () => {
  const c = pisca();
  assert.equal(c.fios.length, 3);
  assert.deepEqual(linhaDoTempo(c, ['L'], 4).L, [0, 1, 0, 1, 0]);
});

test('linha do tempo não altera o circuito original', () => {
  const c = pisca();
  linhaDoTempo(c, ['L'], 3);
  assert.equal(c.pecas[0].q, undefined);
});

test('conferir sequência aponta o primeiro pulso errado', () => {
  const c = criarCircuito([{ id: 'M', tipo: 'ff' }, { id: 'U', tipo: 'um' }, { id: 'L', tipo: 'luz' }]);
  ligar(c, 'U', 'M', 0); ligar(c, 'M', 'L', 0);
  const r = conferir(c, { tipo: 'sequencia', esperado: { L: [0, 1, 0, 1] } });
  assert.equal(r.ok, false);
  assert.match(r.motivo, /pulso 2/);
});

test('Verilog sequencial', () => {
  const v = paraVerilog(pisca());
  assert.match(v, /input\s+wire clk/);
  assert.match(v, /reg mem1 = 1'b0;/);
  assert.match(v, /assign fio1 = ~mem1;/);
  assert.match(v, /always @\(posedge clk\) begin\n\s+mem1 <= fio1;/);
  assert.match(v, /assign luz = mem1;/);
});

test('projeto GOWIN usa os pinos conferidos e clock lento', () => {
  const p = projetoGowin(pisca(), { nome: 'pisca', pulsosPorSegundo: 2 });
  assert.deepEqual(Object.keys(p).sort(), ['LEIA-ME.txt', 'build.tcl', 'pisca.cst', 'pisca.gprj', 'pisca.sdc', 'pisca.v']);
  assert.match(p['pisca.cst'], /IO_LOC "clk" H11;/);
  assert.match(p['pisca.cst'], /IO_LOC "led" L14;/);
  assert.match(p['pisca.gprj'], /GW2A-LV18PG256C8\/I7/);
  // 27 MHz / 2 pulsos por segundo / 2 meias-ondas = 6 750 000 contagens
  assert.match(p['pisca.v'], /contador == 23'd6749999/);
  assert.match(p['pisca.v'], /meu_circuito circuito \(\.clk\(clock_lento\), \.luz\(led\)\);/);
});

test('circuito com chave não exporta', () => {
  const c = duasChaves('and');
  assert.match(motivoNaoExporta(c), /chaves/);
});

test('zip tem assinatura e CRC corretos', () => {
  assert.equal(crc32(new TextEncoder().encode('123456789')), 0xcbf43926);
  const z = zip({ 'a.txt': 'oi' });
  assert.deepEqual([...z.slice(0, 4)], [0x50, 0x4b, 0x03, 0x04]);
});

test('números binários', () => {
  assert.deepEqual(pesos(4), [8, 4, 2, 1]);
  assert.deepEqual(paraBits(9, 4), [1, 0, 0, 1]);
  assert.equal(somar([1, 0, 0, 1]), 9);
  assert.equal(verilogBinario([1, 0, 1, 0]), "4'b1010");
  assert.equal(dica([0, 1, 0, 0], 9), 'A soma deu 4. Faltam 5.');
  assert.equal(dica([1, 0, 0, 1], 9), null);
  for (let n = 0; n < 256; n++) assert.equal(somar(paraBits(n, 8)), n);
});

test('fases binárias pedem números que cabem nas lâmpadas', () => {
  const ids = new Set(FASES.map(f => f.id));
  assert.equal(ids.size, FASES.length, 'ids repetidos');
  for (const f of FASES.filter(x => x.tipo === 'binario')) {
    assert.ok(f.numeros.length > 0, f.id);
    for (const n of f.numeros) assert.ok(n > 0 && n < 2 ** f.bits, f.id + ' pede ' + n);
  }
});
