// Subtração em binário trocando moedas: cada 1 é uma moeda que vale 4, 2, 1...
// Só a lógica (sem tela), para poder ser testada. Colunas: 0 é a da esquerda, n − 1 é a da direita.
//
// fases de cada coluna:
//   'pergunta' → dá para tirar? (só quando embaixo tem 1)
//   'trocou'   → uma moeda acabou de virar duas; se ainda não chegou na coluna da vez, troca de novo
//   'quanto'   → quantas sobram?
//   'fim'      → conta pronta
const bitsDe = (v, n) => Array.from({ length: n }, (_, j) => (v >> (n - 1 - j)) & 1);

export function novaTroca(a, b, n) {
  if (a < b || b < 0 || a >= 2 ** n) throw new Error(`Subtração fora do alcance: ${a} − ${b} com ${n} bits`);
  const A = bitsDe(a, n), B = bitsDe(b, n);
  const st = { a: A, b: B, n, topo: [...A], mudou: Array(n).fill(false), moedas: A.map(v => (v ? ['ok'] : [])), res: Array(n).fill(null), j: n, fase: 'fim', ultima: null, erro: false };
  proximaColuna(st);
  return st;
}
function proximaColuna(st) {
  st.j--; st.ultima = null;
  st.fase = st.j < 0 ? 'fim' : st.b[st.j] ? 'pergunta' : 'quanto';
}
// troca uma moeda da coluna k por duas da coluna k + 1
function trocarDe(st, k) {
  st.topo[k]--; st.topo[k + 1] += 2; st.mudou[k] = st.mudou[k + 1] = true;
  st.moedas[k][st.moedas[k].lastIndexOf('ok')] = 'foi';
  st.moedas[k + 1] = ['ok', 'ok'];
  st.ultima = k; st.fase = 'trocou';
}
function trocarMaisPerto(st) {
  let k = st.j - 1; while (k >= 0 && st.topo[k] === 0) k--;
  trocarDe(st, k);
}
function tirar(st) { st.moedas[st.j][st.moedas[st.j].lastIndexOf('ok')] = 'tira'; st.ultima = null; st.fase = 'quanto'; }

export const chegou = st => st.ultima === st.j - 1;
export function certaTroca(st) {
  if (st.fase === 'pergunta') return st.topo[st.j] >= 1 ? 'tirar' : 'trocar';
  if (st.fase === 'trocou') return chegou(st) ? 'tirar' : 'trocar';
  if (st.fase === 'quanto') return String(st.topo[st.j] - st.b[st.j]);
  return null;
}
// aplica a resposta do aluno; devolve true se estava certa
export function responderTroca(st, r) {
  const certa = certaTroca(st);
  if (certa === null) return false;
  if (r !== certa) { st.erro = true; return false; }
  st.erro = false;
  if (st.fase === 'quanto') { st.res[st.j] = Number(r); proximaColuna(st); }
  else if (r === 'tirar') tirar(st);
  else trocarMaisPerto(st);
  return true;
}
