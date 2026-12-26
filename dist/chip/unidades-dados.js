// Modulo 16 em unidades de 5 fases (Conheca, Faca igual, Varie, Sem ajuda, Desafio). So' dados; o motor esta' em licoes.js.
// Toda receita daqui e' um programa que roda no chip: o que aparece no visor vem dele, inclusive nas escolhas erradas.
import { SOMA } from "./licoes-dados.js";
const muda = (nome, m) => ({ nome, linhas: SOMA.linhas.map((l, i) => m[i] ?? l) }), guarda = n => [`TCMIY ${n}`, `Guarde ${n} e aponte para a próxima`];
export const conta = (a, b) => muda(`fase_conta_${a}_${b}`, { 2: guarda(a), 3: guarda(b) });
const L = SOMA.linhas, SEM_SOMA = muda("fase_sem_soma", { 7: L[4] }), PEGA_DUAS = muda("fase_pega_duas", { 7: L[5] }), CERTA = conta(5, 3);
const CEDO = muda("fase_mostra_cedo", { 7: L[8], 8: L[9], 9: L[7] });
const MAO_CHIP = ["ram", "a", "alu", "x", "y"], hx = s => s.a.toString(16).toUpperCase();
const MESMA = { nome: "fase_mesma_gaveta", linhas: conta(4, 3).linhas.map((l, i) => i === 6 ? L[1] : l) };
// soma de tres numeros (1 + 2 + 3); g = gaveta apontada antes da ultima soma
const tres = g => ({ nome: `fase_tres_${g}`, linhas: [L[0], L[1], guarda(1), guarda(2), guarda(3), L[4], L[5], L[6], L[7], [`TCY ${g}`, `Aponte para a gaveta ${g}`], L[7], L[8], L[9], L[10]] }), T0 = tres(0), T1 = tres(1), T2 = tres(2);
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
    { t: "ordem", f: "Agora a receita inteira. Toque nas ordens, da primeira à última.", itens: ["Guarde 5", "Guarde 3", "Pegue o 5", "Some o 3", "Mostre no visor"], ini: "O que o chip precisa ter antes de somar?", depois: "Uma receita inteira se chama programa (lista de instruções)." }] }] },
{ id: "u2", titulo: "Gavetas e conta", resumo: "Onde os números ficam e onde se somam.", fases: [
  { id: "u2f1", nome: "Conheça", titulo: "Cada número na sua gaveta", ganho: "Você sabe onde ficam os números", prog: CERTA, telas: [
    { t: "iso", modo: "guardar", f: "O chip precisa guardar o 5 e o 3. Toque no número que brilha.", depois: "Cada número ficou em uma gaveta." },
    { t: "iso", modo: "copiar", f: "Toque na gaveta que brilha para pegar o 5.", depois: "O 5 foi para a mão do chip." },
    { t: "iso", modo: "somar", f: "Agora toque na gaveta do 3 para somar.", depois: "O 5 e o 3 se encontraram na peça que soma. Deu 8." },
    { t: "escolha", cena: "contas", q: "O chip já pegou o 5. O que tem agora na gaveta 0?", op: ["Nada", "O 8", "Ainda o 5"], certa: 2, ok: "Pegar é copiar. O 5 continua lá.", err: "Pegar é copiar. O 5 continua na gaveta 0." }] },
  { id: "u2f2", nome: "Faça igual", titulo: "Guardar, pegar, somar", ganho: "Você somou dentro do chip", prog: CERTA, telas: [
    { t: "ver", c: 3, f: "No chip, as gavetas são a RAM (memória que muda). São 64.", foco: ["ram"] },
    { t: "passo", c: 3, n: 1, mao: 1, f: "Guarde o 5. A moldura mostra a gaveta escolhida.", foco: ["ram", "x", "y"], depois: "O 5 entrou, e a moldura já foi para a gaveta 1." },
    { t: "passo", c: 4, n: 1, mao: 1, f: "Guarde o 3. Olhe o Y (número da gaveta).", foco: ["ram", "x", "y"], depois: "Y foi para 2, a próxima gaveta." },
    { t: "passo", c: 5, n: 2, mao: 1, acao: "Voltar e pegar", f: "Volte à gaveta 0 e pegue o 5. Olhe o acumulador (a mão do chip).", foco: MAO_CHIP, depois: "O 5 foi copiado para o acumulador." },
    { t: "passo", c: 7, n: 2, mao: 1, acao: "Apontar e somar", f: "Aponte para o 3 e some. Olhe a ULA (peça que soma).", foco: MAO_CHIP, depois: "A ULA juntou 3 e 5. O 8 ficou no acumulador." },
    { t: "escolha", q: "Onde ficou o resultado da soma?", op: ["Na gaveta 0", "No acumulador", "No PC"], certa: 1, foco: MAO_CHIP, ok: "A ULA soma, e o acumulador segura o resultado.", err: "Olhe o chip: o 8 está no acumulador." }] },
  { id: "u2f3", nome: "Varie", titulo: "Outra gaveta, outra conta", ganho: "Você previu a conta do chip", prog: conta(4, 3), telas: [
    { t: "prever", prog: conta(4, 3), muda: [2], c: 1, n: 8, vel: 4, q: "Agora ele guarda 4 e 3. Quanto vai ficar no acumulador?", op: ["4", "7", "3"], val: hx, foco: MAO_CHIP, ok: "4 da mão mais 3 da gaveta: 7.", err: "4 da mão mais 3 da gaveta dá 7." },
    { t: "prever", prog: MESMA, muda: [6], c: 1, n: 8, vel: 4, q: "Mudei uma linha: antes de somar, ele aponta para a gaveta 0. Quanto dá?", op: ["8", "7", "4"], val: hx, foco: MAO_CHIP, ok: "Ele somou o 4 com o próprio 4. O 3 ficou de fora.", err: "Deu 8: ele somou o 4 da mão com o 4 da gaveta 0." },
    { t: "escolha", prog: CERTA, c: 5, q: "X vale 0 e Y vale 2. Que número está na gaveta escolhida?", op: ["5", "3", "0"], certa: 2, foco: ["ram", "x", "y"], ok: "A gaveta 2 ainda está com 0.", err: "Siga a moldura: a gaveta 2 ainda está com 0." },
    { t: "escolha", selo: "Relembre: A receita", q: "Quem marca a próxima linha da receita?", op: ["O acumulador", "O PC", "A RAM"], certa: 1, foco: null, ok: "O PC é o dedo na receita.", err: "É o PC, o dedo na receita." }] },
  { id: "u2f4", nome: "Sem ajuda", titulo: "Pare na hora da conta", ganho: "Você fez a conta sem ajuda", prog: CERTA, telas: [
    { t: "linha", c: 5, q: "Toque na linha que copia um número para a mão.", alvo: 5, foco: null, ok: "TMA copia da gaveta para o acumulador.", dica: "Procure a linha que pega um número." },
    { t: "conduza", prog: CERTA, limpa: 1, c: 5, alvo: 9, f: "Execute linha por linha. Pare assim que o acumulador tiver 8.", foco: null, depois: "Parou na hora certa: a soma acabou de acontecer.", cedo: "Ainda não. Olhe o número no acumulador.", tarde: "Passou. O 8 já estava lá antes. Vamos de novo." },
    { t: "escolha", c: 9, q: "A soma já foi feita. O que tem agora na gaveta 1?", op: ["O 3", "O 8", "Nada"], certa: 0, foco: null, ok: "Somar também não apaga a gaveta.", err: "Olhe a RAM: o 3 continua lá. Somar não apaga a gaveta." },
    { t: "prever", prog: conta(2, 4), c: 1, n: 8, vel: 4, q: "Outra receita: veja os números que ela guarda. Quanto dá no acumulador?", op: ["8", "6", "2"], val: hx, foco: null, ok: "2 + 4 = 6.", err: "A receita guarda 2 e 4: 2 + 4 = 6." }] },
  { id: "u2f5", nome: "Desafio", titulo: "Três números", ganho: "Você fez o chip somar três números", prog: T1, telas: [
    { t: "passo", prog: T1, c: 1, n: 13, vel: 5, visor: true, acao: "Testar a receita", f: "Esta receita devia fazer 1 + 2 + 3. Teste.", foco: TUDO, depois: "Apareceu 5, e não 6. Uma linha aponta para a gaveta errada." },
    { t: "linha", prog: T1, c: 14, visor: true, q: "Toque na linha que aponta para a gaveta errada.", alvo: 9, foco: ["ram"], ok: "Aqui ele somou o 2 outra vez, em vez do 3.", dica: "Siga com o dedo: ele soma o 2. Depois devia buscar o 3." },
    { t: "troca", prog: T1, visor: true, muda: [9], alvo: "6", q: "Para onde ele deve apontar?", foco: TUDO, op: [{ txt: "Gaveta 0", prog: T0 }, { txt: "Gaveta 2", prog: T2 }, { txt: "Gaveta 1", prog: T1 }], depois: "O 3 estava na gaveta 2. Agora deu 6." },
    { t: "ordem", f: "Qual é o caminho de um número? Toque na ordem certa.", itens: ["Guardar na RAM", "Copiar para o acumulador", "Somar na ULA", "Mostrar no visor"], ini: "O número precisa estar guardado em algum lugar.", depois: "A RAM guarda, o acumulador segura e a ULA soma." }] }] }];
