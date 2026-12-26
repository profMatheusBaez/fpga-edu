// Modulo 16 em unidades de 5 fases (Conheca, Faca igual, Varie, Sem ajuda, Desafio). So' dados; o motor esta' em licoes.js.
// Toda receita daqui e' um programa que roda no chip: o que aparece no visor vem dele, inclusive nas escolhas erradas.
import { SOMA } from "./licoes-dados.js";
const muda = (nome, m) => ({ nome, linhas: SOMA.linhas.map((l, i) => m[i] ?? l) }), guarda = n => [`TCMIY ${n}`, `Guarde ${n} e aponte para a próxima`];
export const conta = (a, b) => muda(`fase_conta_${a}_${b}`, { 2: guarda(a), 3: guarda(b) });
const L = SOMA.linhas, SEM_SOMA = muda("fase_sem_soma", { 7: L[4] }), PEGA_DUAS = muda("fase_pega_duas", { 7: L[5] }), CERTA = conta(5, 3);
const CEDO = muda("fase_mostra_cedo", { 7: L[8], 8: L[9], 9: L[7] });
const A = [2, 4, 5], B = [1, 3, 4];
export const visor = s => s.sl ? (s.o & 15).toString(16).toUpperCase() : "apagado";
const TUDO = ["a", "alu", "ram", "o", "opla", "opad"];
export const UNIDADES = [{ id: "u1", titulo: "A receita", resumo: "O chip segue instruções, uma por vez.", fases: [
  { id: "u1f1", nome: "Conheça", titulo: "Quem faz a conta?", ganho: "Você conheceu a receita do chip", prog: CERTA, telas: [
    { t: "iso", modo: "calc", f: "Faça 5 + 3. Toque na tecla que brilha.", depois: "Deu 8. Mas quem fez a conta?" },
    { t: "iso", modo: "abrir", f: "Toque na calculadora para abrir.", depois: "Foi o chip, a peça preta ligada às teclas e ao visor." },
    { t: "iso", modo: "receita", f: "O chip segue uma receita. Toque na linha que brilha.", depois: "Quatro linhas, uma de cada vez, e o 8 apareceu." },
    { t: "escolha", cena: "receita", q: "Como o chip soube o que fazer?", op: ["Pensou sozinho", "Seguiu a receita, linha por linha", "Fez todas as linhas de uma vez"], certa: 1, ok: "Cada linha da receita se chama instrução (ordem simples).", err: "Ele seguiu a receita, uma linha por vez. Cada linha se chama instrução (ordem simples)." }] },
  { id: "u1f2", nome: "Faça igual", titulo: "Uma linha por vez", ganho: "Você fez o chip andar", prog: CERTA, telas: [
    { t: "ver", c: 1, f: "Este é o chip visto por dentro. Aqui, as 4 linhas viram 11 linhas bem pequenas.", foco: ["rom", "ir", "ram", "alu", "a", "opla", "opad"] },
    { t: "passo", c: 1, n: 1, mao: 1, f: "Faça o chip executar a primeira linha.", foco: ["ir", "x", "ram"], depois: "Uma linha pronta. A marca da receita desceu." },
    { t: "passo", c: 2, n: 1, mao: 1, f: "Mais uma. Olhe o PC (o dedo que marca a próxima linha).", foco: ["pc", "ir", "rom"], depois: "O PC andou sozinho para a linha seguinte." },
    { t: "passo", c: 3, n: 1, mao: 1, f: "Esta linha manda guardar o 5. Olhe as gavetas da RAM.", foco: ["ram", "ir", "cki"], depois: "O 5 entrou na gaveta 0." },
    { t: "passo", c: 4, n: 7, mao: 1, vel: 4, visor: true, f: "Execute as linhas que faltam.", foco: TUDO, depois: "O visor mostra 8: 5 + 3." },
    { t: "escolha", q: "O que o PC faz?", op: ["Marca a próxima linha", "Soma os números", "Acende o visor"], certa: 0, foco: ["pc", "ir", "rom"], ok: "O PC é o dedo na receita.", err: "O PC é o dedo na receita: ele marca a próxima linha." }] },
  { id: "u1f3", nome: "Varie", titulo: "Mudou a receita, mudou o resultado", ganho: "Você previu o que o chip faz", prog: conta(2, 3), telas: [
    { t: "prever", prog: conta(2, 3), muda: [2], c: 1, n: 10, vel: 4, visor: true, q: "Mudei uma linha: agora ele guarda 2, e não 5. O que o visor vai mostrar?", op: ["8", "2", "5"], val: visor, foco: TUDO, ok: "Outra receita, outro resultado: 2 + 3 = 5.", err: "O chip seguiu a receita nova: 2 + 3 = 5." },
    { t: "numeros", prog: CERTA, muda: [2, 3], visor: true, a: A, b: B, ini: [5, 3], alvo: "6", f: "Troque os números até o visor mostrar 6.", foco: TUDO, depois: "Você mudou a receita, e o chip obedeceu." },
    { t: "prever", prog: CEDO, muda: [7, 8, 9], c: 1, n: 10, vel: 4, visor: true, q: "Troquei a ordem: mostrar vem antes de somar. O que o visor vai mostrar?", op: ["5", "8", "3"], val: visor, foco: TUDO, ok: "Ele mostrou o 5 que estava na mão. A soma veio tarde.", err: "Apareceu 5: ele mostrou antes de somar." },
    { t: "escolha", prog: CEDO, c: 11, visor: true, q: "Os números eram 5 e 3. Por que não apareceu 8?", op: ["O chip errou a conta", "O 3 sumiu da gaveta", "A ordem das linhas mudou"], certa: 2, foco: ["a", "o", "opla", "opad"], ok: "O chip segue a ordem que está escrita, sem corrigir.", err: "O chip não errou. Ele seguiu a ordem que estava escrita." },
    { t: "escolha", cena: "bit", selo: "Relembre: bits", q: "Quantos valores um bit pode ter?", op: ["Um", "Dois", "Dez"], certa: 1, ok: "0 ou 1. A receita também é guardada em bits.", err: "São dois: 0 ou 1. A receita também é guardada em bits." }] },
  { id: "u1f4", nome: "Sem ajuda", titulo: "Você conduz", ganho: "Você conduziu o chip sem ajuda", prog: CERTA, telas: [
    { t: "linha", c: 6, q: "Olhe a caixa Instrução. Toque na linha que o chip vai fazer agora.", alvo: 5, foco: ["ir"], ok: "TMA: pegue o número da gaveta.", dica: "Compare o código da caixa Instrução com o da receita." },
    { t: "linha", c: 6, q: "Toque na linha que faz a conta.", alvo: 7, foco: null, ok: "Ela soma o número da gaveta com o da mão.", dica: "Procure a linha que junta dois números." },
    { t: "conduza", prog: CERTA, limpa: 1, c: 1, alvo: 5, f: "Execute linha por linha. Pare assim que o 3 estiver guardado.", foco: null, depois: "Parou na hora certa: 5 e 3 nas gavetas.", cedo: "Ainda não. O 3 não está na RAM.", tarde: "Passou. O 3 já estava guardado antes. Vamos de novo." },
    { t: "prever", c: 5, n: 1, q: "O chip vai executar mais uma linha. Qual será a próxima depois dela?", op: ["TDO", "TMA", "TCMIY 5"], val: (s, d) => d(s.ir), foco: null, ok: "Depois de TCY 0 vem TMA, como na receita.", err: "A receita segue em ordem: depois de TCY 0 vem TMA." }] },
  { id: "u1f5", nome: "Desafio", titulo: "Conserte a receita", ganho: "Você consertou um programa", prog: SEM_SOMA, telas: [
    { t: "passo", prog: SEM_SOMA, c: 1, n: 10, vel: 4, visor: true, acao: "Testar a receita", f: "Esta receita devia fazer 5 + 3. Teste.", foco: TUDO, depois: "Apareceu 5, e não 8. Tem uma linha errada." },
    { t: "linha", prog: SEM_SOMA, c: 11, visor: true, q: "Toque na linha errada.", alvo: 7, foco: ["a"], ok: "Aqui o chip devia somar, mas só mudou de gaveta.", dica: "Siga com o dedo: 5 na mão, gaveta 1 apontada… e agora?" },
    { t: "troca", prog: SEM_SOMA, visor: true, muda: [7], alvo: "8", q: "Que linha entra no lugar dela?", foco: TUDO, op: [{ txt: L[5][1], prog: PEGA_DUAS }, { txt: L[4][1], prog: SEM_SOMA }, { txt: L[7][1], prog: CERTA }], depois: "Agora ele soma, e o 8 apareceu." },
    { t: "numeros", prog: CERTA, muda: [2, 3], visor: true, a: A, b: B, ini: [5, 3], alvo: "9", f: "Novo pedido: o visor tem que mostrar 9.", foco: TUDO, depois: "Só 5 + 4 dava 9 com esses números." },
    { t: "ordem", f: "Agora a receita inteira. Toque nas ordens, da primeira à última.", itens: ["Guarde 5", "Guarde 3", "Pegue o 5", "Some o 3", "Mostre no visor"], ini: "O que o chip precisa ter antes de somar?", depois: "Uma receita inteira se chama programa (lista de instruções)." }] }] }];
