// Modulo 16 em unidades de 5 fases (Conheca, Faca igual, Varie, Sem ajuda, Desafio). So' dados; o motor esta' em licoes.js.
// Toda receita daqui e' um programa que roda no chip: o que aparece no visor vem dele, inclusive nas escolhas erradas.
import { SOMA, CARRY, TUDO as TECLA } from "./licoes-dados.js";
const muda = (nome, m) => ({ nome, linhas: SOMA.linhas.map((l, i) => m[i] ?? l) }), guarda = n => [`TCMIY ${n}`, `Guarde ${n} e aponte para a próxima`];
export const conta = (a, b) => muda(`fase_conta_${a}_${b}`, { 2: guarda(a), 3: guarda(b) });
const L = SOMA.linhas, SEM_SOMA = muda("fase_sem_soma", { 7: L[4] }), PEGA_DUAS = muda("fase_pega_duas", { 7: L[5] }), CERTA = conta(5, 3);
const CEDO = muda("fase_mostra_cedo", { 7: L[8], 8: L[9], 9: L[7] });
const MAO_CHIP = ["ram", "a", "alu", "x", "y"], hx = s => s.a.toString(16).toUpperCase();
const MESMA = { nome: "fase_mesma_gaveta", linhas: conta(4, 3).linhas.map((l, i) => i === 6 ? L[1] : l) };
// soma de tres numeros (1 + 2 + 3); g = gaveta apontada antes da ultima soma
const tres = g => ({ nome: `fase_tres_${g}`, linhas: [L[0], L[1], guarda(1), guarda(2), guarda(3), L[4], L[5], L[6], L[7], [`TCY ${g}`, `Aponte para a gaveta ${g}`], L[7], L[8], L[9], L[10]] }), T0 = tres(0), T1 = tres(1), T2 = tres(2);
// n + 8 com desvio: passou de 15, anota a sobra na gaveta 1
const mexe = (P, nome, m) => ({ nome, linhas: P.linhas.map((l, i) => m[i] ?? l) }), passa = n => mexe(CARRY, `fase_passa_${n}`, { 2: guarda(n) }), P1 = passa(1), P7 = passa(7), P8 = passa(8), P9 = passa(9);
const PERDE = mexe(P9, "fase_perde_sobra", { 6: ["BR FIM", "Passou de 15? Pule para a linha 8"] }), VOLTA0 = mexe(P9, "fase_volta_0", { 6: ["TCY 0", "Volte para a gaveta 0"] }), PEGA = mexe(P9, "fase_pega_de_novo", { 6: L[5] });
const S_pulo = (s, d) => d(s.ir) === "TCY 1" ? "Sim" : "Não", DESVIO = ["a", "alu", "s", "ir", "pc"];
// tecla + 3 no visor, sem parar
const SO3 = mexe(TECLA, "fase_so_3", { 5: ["TMA", "Pegue o número da gaveta"] }), LE2 = mexe(TECLA, "fase_le_duas", { 5: ["TKA", "Leia as teclas"] }), APONTA = mexe(TECLA, "fase_aponta_duas", { 5: ["TCY 1", "Aponte para a gaveta 1"] }), CAMINHO = ["kp", "a", "alu", "ram", "o", "opla", "opad"];
const A = [2, 4, 5], B = [1, 3, 4];
export const visor = s => s.sl ? (s.o & 15).toString(16).toUpperCase() : "apagado";
const TUDO = ["a", "alu", "ram", "o", "opla", "opad"];
export const UNIDADES = [{ id: "u1", titulo: "A receita", resumo: "O chip segue instruções, uma por vez.", fases: [
  { id: "u1f1", nome: "Conheça", titulo: "Quem faz a conta?", ganho: "Você conheceu a receita do chip", guarde: "O chip não pensa: ele segue uma receita, uma linha por vez.", prog: CERTA, telas: [
    { t: "iso", modo: "calc", f: "Faça 5 + 3. Toque na tecla que brilha.", depois: "Deu 8. Mas quem fez a conta?" },
    { t: "iso", modo: "abrir", f: "Toque na calculadora para abrir.", depois: "Foi o chip, a peça preta ligada às teclas e ao visor." },
    { t: "iso", modo: "receita", f: "O chip segue uma receita. Toque na linha que brilha.", depois: "Quatro linhas, uma de cada vez, e o 8 apareceu." },
    { t: "escolha", cena: "receita", q: "Como o chip soube o que fazer?", op: ["Pensou sozinho", "Seguiu a receita, linha por linha", "Fez todas as linhas de uma vez"], certa: 1, ok: "Cada linha da receita se chama instrução (ordem simples).", err: "Ele seguiu a receita, uma linha por vez. Cada linha se chama instrução (ordem simples)." }] },
  { id: "u1f2", nome: "Faça igual", titulo: "Uma linha por vez", ganho: "Você fez o chip andar", guarde: "Cada linha faz uma coisa bem pequena. O PC marca a próxima.", prog: CERTA, telas: [
    { t: "ver", c: 1, f: "Este é o chip por dentro. Ao lado está a receita dele, com 11 linhas.", foco: ["rom", "ir", "ram", "alu", "a", "opad"] },
    { t: "passo", c: 1, n: 1, mao: 1, acao: "Fazer a linha 1", f: "Linha 1: abra o armário 0. O chip tem 4 armários de gavetas.", foco: ["ir", "x", "ram"], depois: "Armário 0 aberto. Vamos usar só ele." },
    { t: "ver", c: 2, f: "Este é o PC (o dedo na receita). Ele marca o número da próxima linha.", foco: ["pc", "ir", "rom"] },
    { t: "passo", c: 2, n: 1, mao: 1, acao: "Fazer a linha 2", f: "Linha 2: aponte para a gaveta 0. Ainda não guarda nada.", foco: ["ir", "y", "ram"], depois: "A moldura laranja mostra a gaveta marcada: a 0." },
    { t: "passo", c: 3, n: 1, mao: 1, acao: "Fazer a linha 3", f: "Linha 3: guarde o 5 na gaveta marcada.", foco: ["ir", "ram"], depois: "O 5 entrou na gaveta 0, e a marca já foi para a gaveta 1." },
    { t: "passo", c: 4, n: 1, mao: 1, acao: "Fazer a linha 4", f: "Linha 4: guarde o 3 na gaveta marcada, a 1.", foco: ["ir", "ram"], depois: "Agora o 5 e o 3 estão guardados." },
    { t: "passo", c: 5, n: 1, mao: 1, acao: "Fazer a linha 5", f: "Linha 5: volte para a gaveta 0, onde está o 5.", foco: ["ir", "y", "ram"], depois: "A marca voltou para o 5." },
    { t: "passo", c: 6, n: 1, mao: 1, acao: "Fazer a linha 6", f: "Linha 6: pegue o número. Ele vai para a mão do chip (acumulador).", foco: ["ram", "alu", "a"], depois: "A mão tem 5. A gaveta continua com o 5: pegar é copiar." },
    { t: "passo", c: 7, n: 1, mao: 1, acao: "Fazer a linha 7", f: "Linha 7: aponte para a gaveta 1, onde está o 3.", foco: ["ir", "y", "ram"], depois: "A mão tem 5, e a marca está no 3. Tudo pronto para somar." },
    { t: "passo", c: 8, n: 1, mao: 1, acao: "Fazer a linha 8", f: "Linha 8: some a mão com a gaveta. Olhe a ULA (peça que soma).", foco: ["ram", "alu", "a"], depois: "5 + 3 = 8. O resultado ficou na mão." },
    { t: "passo", c: 9, n: 1, mao: 1, visor: true, acao: "Fazer a linha 9", f: "Linha 9: ligue o visor. Assim ele fica pronto.", foco: ["ir", "a", "o", "opad"], depois: "Visor pronto. Falta mandar o número." },
    { t: "passo", c: 10, n: 1, mao: 1, visor: true, acao: "Fazer a linha 10", f: "Linha 10: mostre. O número vai da mão para o visor.", foco: ["a", "o", "opad"], depois: "O visor mostra 8. A linha 11 só faz o chip ficar parado." },
    { t: "escolha", c: 2, q: "O que o PC faz?", op: ["Marca a próxima linha", "Soma os números", "Acende o visor"], certa: 0, foco: ["pc", "ir", "rom"], ok: "O PC é o dedo na receita.", err: "O PC é o dedo na receita: ele marca a próxima linha." }] },
  { id: "u1f3", nome: "Varie", titulo: "Mudou a receita, mudou o resultado", ganho: "Você previu o que o chip faz", guarde: "Mudou a linha ou a ordem, mudou o resultado.", prog: conta(2, 3), telas: [
    { t: "prever", prog: conta(2, 3), muda: [2], c: 1, n: 10, visor: true, q: "Mudei uma linha: agora ele guarda 2, e não 5. O que o visor vai mostrar?", op: ["8", "2", "5"], val: visor, foco: TUDO, ok: "Outra receita, outro resultado: 2 + 3 = 5.", err: "O chip seguiu a receita nova: 2 + 3 = 5." },
    { t: "numeros", prog: CERTA, muda: [2, 3], visor: true, a: A, b: B, ini: [5, 3], alvo: "6", f: "Troque os números até o visor mostrar 6.", foco: TUDO, depois: "Você mudou a receita, e o chip obedeceu." },
    { t: "prever", prog: CEDO, muda: [7, 8, 9], c: 1, n: 10, visor: true, q: "Troquei a ordem: mostrar vem antes de somar. O que o visor vai mostrar?", op: ["5", "8", "3"], val: visor, foco: TUDO, ok: "Ele mostrou o 5 que estava na mão. A soma veio tarde.", err: "Apareceu 5: ele mostrou antes de somar." },
    { t: "escolha", prog: CEDO, c: 11, visor: true, q: "Os números eram 5 e 3. Por que não apareceu 8?", op: ["O chip errou a conta", "O 3 sumiu da gaveta", "A ordem das linhas mudou"], certa: 2, foco: ["a", "o", "opla", "opad"], ok: "O chip segue a ordem que está escrita, sem corrigir.", err: "O chip não errou. Ele seguiu a ordem que estava escrita." },
    { t: "escolha", cena: "bit", selo: "Relembre: bits", q: "Quantos valores um bit pode ter?", op: ["Um", "Dois", "Dez"], certa: 1, ok: "0 ou 1. A receita também é guardada em bits.", err: "São dois: 0 ou 1. A receita também é guardada em bits." }] },
  { id: "u1f4", nome: "Sem ajuda", titulo: "Você conduz", ganho: "Você conduziu o chip sem ajuda", guarde: "Para saber o que o chip vai fazer, leia a linha marcada.", prog: CERTA, telas: [
    { t: "linha", c: 6, q: "A caixa Instrução mostra o que o chip vai fazer agora. Toque nessa linha da receita.", alvo: 5, foco: ["ir"], ok: "Linha 6: pegue o número da gaveta.", dica: "Leia a caixa Instrução e procure a mesma ordem na receita." },
    { t: "linha", c: 6, q: "Toque na linha que faz a conta.", alvo: 7, foco: ["a", "alu"], ok: "Ela soma o número da gaveta com o da mão.", dica: "Procure a linha que junta dois números." },
    { t: "conduza", prog: CERTA, limpa: 1, c: 1, alvo: 5, f: "Execute linha por linha. Pare assim que o 3 estiver guardado.", foco: null, depois: "Parou na hora certa: 5 e 3 nas gavetas.", cedo: "Ainda não. O 3 não está na RAM.", tarde: "Passou. O 3 já estava guardado antes. Vamos de novo." },
    { t: "prever", c: 5, n: 1, q: "O chip vai executar mais uma linha. Qual será a próxima depois dela?", op: ["Mostre no visor", "Pegue o número da gaveta", "Guarde 5 e aponte para a próxima"], val: (s, d, t) => t, foco: null, ok: "Depois da linha 5 vem a 6: pegue o número.", err: "A receita segue em ordem: depois da linha 5 vem a 6." }] },
  { id: "u1f5", nome: "Desafio", titulo: "Conserte a receita", ganho: "Você consertou um programa", guarde: "Para consertar, siga a receita linha por linha até achar a errada.", prog: SEM_SOMA, telas: [
    { t: "passo", prog: SEM_SOMA, c: 1, n: 10, visor: true, acao: "Testar a receita", f: "Esta receita devia fazer 5 + 3. Teste.", foco: TUDO, depois: "Apareceu 5, e não 8. Tem uma linha errada." },
    { t: "linha", prog: SEM_SOMA, c: 11, visor: true, q: "Toque na linha errada.", alvo: 7, foco: ["a"], ok: "Aqui o chip devia somar, mas só mudou de gaveta.", dica: "Siga com o dedo: 5 na mão, gaveta 1 apontada… e agora?" },
    { t: "troca", prog: SEM_SOMA, visor: true, muda: [7], alvo: "8", q: "Que linha entra no lugar dela?", foco: TUDO, op: [{ txt: L[5][1], prog: PEGA_DUAS }, { txt: L[4][1], prog: SEM_SOMA }, { txt: L[7][1], prog: CERTA }], depois: "Agora ele soma, e o 8 apareceu." },
    { t: "numeros", prog: CERTA, muda: [2, 3], visor: true, a: A, b: B, ini: [5, 3], alvo: "9", f: "Novo pedido: o visor tem que mostrar 9.", foco: TUDO, depois: "Só 5 + 4 dava 9 com esses números." },
    { t: "ordem", f: "Agora a receita inteira. Toque nas ordens, da primeira à última.", itens: ["Guarde 5", "Guarde 3", "Pegue o 5", "Some o 3", "Mostre no visor"], ini: "O que o chip precisa ter antes de somar?", depois: "Uma receita inteira se chama programa (lista de instruções)." }] }] },
{ id: "u2", titulo: "Gavetas e conta", resumo: "Onde os números ficam e onde se somam.", fases: [
  { id: "u2f1", nome: "Conheça", titulo: "Cada número na sua gaveta", ganho: "Você sabe onde ficam os números", guarde: "Os números ficam nas gavetas. Pegar é copiar.", prog: CERTA, telas: [
    { t: "iso", modo: "guardar", f: "O chip precisa guardar o 5 e o 3. Toque no número que brilha.", depois: "Cada número ficou em uma gaveta." },
    { t: "iso", modo: "copiar", f: "Toque na gaveta que brilha para pegar o 5.", depois: "O 5 foi para a mão do chip." },
    { t: "iso", modo: "somar", f: "Agora toque na gaveta do 3 para somar.", depois: "O 5 e o 3 se encontraram na peça que soma. Deu 8." },
    { t: "escolha", cena: "contas", q: "O chip já pegou o 5. O que tem agora na gaveta 0?", op: ["Nada", "O 8", "Ainda o 5"], certa: 2, ok: "Pegar é copiar. O 5 continua lá.", err: "Pegar é copiar. O 5 continua na gaveta 0." }] },
  { id: "u2f2", nome: "Faça igual", titulo: "Guardar, pegar, somar", ganho: "Você somou dentro do chip", guarde: "A RAM guarda, a ULA soma e o acumulador segura o resultado.", prog: CERTA, telas: [
    { t: "ver", c: 3, f: "No chip, as gavetas são a RAM (memória que muda). São 64.", foco: ["ram"], todas: 1 },
    { t: "passo", c: 3, n: 1, mao: 1, f: "Agora de perto. Guarde o 5: a moldura mostra a gaveta escolhida.", foco: ["ram", "x", "y"], depois: "O 5 entrou, e a moldura já foi para a gaveta 1." },
    { t: "passo", c: 4, n: 1, mao: 1, f: "Guarde o 3. Olhe o Y (número da gaveta).", foco: ["ram", "x", "y"], depois: "O Y foi para 2: marca a próxima gaveta." },
    { t: "passo", c: 5, n: 2, mao: 1, acao: "Voltar e pegar", f: "Volte à gaveta 0 e pegue o 5. Olhe o acumulador (a mão do chip).", foco: MAO_CHIP, depois: "O 5 foi copiado para o acumulador." },
    { t: "passo", c: 7, n: 2, mao: 1, acao: "Apontar e somar", f: "Aponte para o 3 e some. Olhe a ULA (peça que soma).", foco: MAO_CHIP, depois: "A ULA juntou 3 e 5. O 8 ficou no acumulador." },
    { t: "escolha", q: "Onde ficou o resultado da soma?", op: ["Na gaveta 0", "No acumulador", "No PC"], certa: 1, foco: MAO_CHIP, ok: "A ULA soma, e o acumulador segura o resultado.", err: "Olhe o chip: o 8 está no acumulador." }] },
  { id: "u2f3", nome: "Varie", titulo: "Outra gaveta, outra conta", ganho: "Você previu a conta do chip", guarde: "O Y escolhe a gaveta. Gaveta diferente, conta diferente.", prog: conta(4, 3), telas: [
    { t: "prever", prog: conta(4, 3), muda: [2], c: 1, n: 8, q: "Agora ele guarda 4 e 3. Quanto vai ficar no acumulador?", op: ["4", "7", "3"], val: hx, foco: MAO_CHIP, ok: "4 da mão mais 3 da gaveta: 7.", err: "4 da mão mais 3 da gaveta dá 7." },
    { t: "prever", prog: MESMA, muda: [6], c: 1, n: 8, q: "Mudei uma linha: antes de somar, ele aponta para a gaveta 0. Quanto dá?", op: ["8", "7", "4"], val: hx, foco: MAO_CHIP, ok: "Ele somou o 4 com o próprio 4. O 3 ficou de fora.", err: "Deu 8: ele somou o 4 da mão com o 4 da gaveta 0." },
    { t: "escolha", prog: CERTA, c: 5, q: "O Y marca a gaveta 2. Que número está nela?", op: ["5", "3", "0"], certa: 2, foco: ["ram", "x", "y"], ok: "A gaveta 2 ainda está com 0.", err: "Siga a moldura: a gaveta 2 ainda está com 0." },
    { t: "escolha", selo: "Relembre: A receita", q: "Quem marca a próxima linha da receita?", op: ["O acumulador", "O PC", "A RAM"], certa: 1, foco: null, ok: "O PC é o dedo na receita.", err: "É o PC, o dedo na receita." }] },
  { id: "u2f4", nome: "Sem ajuda", titulo: "Pare na hora da conta", ganho: "Você fez a conta sem ajuda", guarde: "Somar não apaga as gavetas.", prog: CERTA, telas: [
    { t: "linha", c: 5, q: "Toque na linha que copia um número para a mão.", alvo: 5, foco: ["a"], ok: "Pegar é copiar da gaveta para o acumulador (a mão).", dica: "Procure a linha que pega um número." },
    { t: "conduza", prog: CERTA, limpa: 1, c: 5, alvo: 9, f: "Execute linha por linha. Pare assim que o acumulador tiver 8.", foco: null, depois: "Parou na hora certa: a soma acabou de acontecer.", cedo: "Ainda não. Olhe o número no acumulador.", tarde: "Passou. O 8 já estava lá antes. Vamos de novo." },
    { t: "escolha", c: 9, q: "A soma já foi feita. O que tem agora na gaveta 1?", op: ["O 3", "O 8", "Nada"], certa: 0, foco: null, ok: "Somar também não apaga a gaveta.", err: "Olhe a RAM: o 3 continua lá. Somar não apaga a gaveta." },
    { t: "prever", prog: conta(2, 4), c: 1, n: 8, q: "Outra receita: veja os números que ela guarda. Quanto dá no acumulador?", op: ["8", "6", "2"], val: hx, foco: null, ok: "2 + 4 = 6.", err: "A receita guarda 2 e 4: 2 + 4 = 6." }] },
  { id: "u2f5", nome: "Desafio", titulo: "Três números", ganho: "Você fez o chip somar três números", guarde: "Para somar três números, o chip soma dois e depois soma o terceiro.", prog: T1, telas: [
    { t: "passo", prog: T1, c: 1, n: 13, visor: true, acao: "Testar a receita", f: "Esta receita devia fazer 1 + 2 + 3. Teste.", foco: TUDO, depois: "Apareceu 5, e não 6. Uma linha aponta para a gaveta errada." },
    { t: "linha", prog: T1, c: 14, visor: true, q: "Toque na linha que aponta para a gaveta errada.", alvo: 9, foco: ["ram"], ok: "Aqui ele somou o 2 outra vez, em vez do 3.", dica: "Siga com o dedo: ele soma o 2. Depois devia buscar o 3." },
    { t: "troca", prog: T1, visor: true, muda: [9], alvo: "6", q: "Para onde ele deve apontar?", foco: TUDO, op: [{ txt: "Gaveta 0", prog: T0 }, { txt: "Gaveta 2", prog: T2 }, { txt: "Gaveta 1", prog: T1 }], depois: "O 3 estava na gaveta 2. Agora deu 6." },
    { t: "ordem", f: "Qual é o caminho de um número? Toque na ordem certa.", itens: ["Guardar na RAM", "Copiar para o acumulador", "Somar na ULA", "Mostrar no visor"], ini: "O número precisa estar guardado em algum lugar.", depois: "A RAM guarda, o acumulador segura e a ULA soma." }] }] },
{ id: "u3", titulo: "Não coube! e caminhos", resumo: "O que acontece acima de 15 e como o chip desvia.", fases: [
  { id: "u3f1", nome: "Conheça", titulo: "O maior número", ganho: "Você viu o que acontece quando não cabe", guarde: "Em 4 lâmpadas cabe até 15. Se passar, um aviso acende.", prog: P9, telas: [
    { t: "iso", modo: "lampadas", f: "O chip conta com 4 lâmpadas. Toque na que brilha.", depois: "8 + 4 + 2 + 1 = 15. É o maior número que cabe." },
    { t: "iso", modo: "transborda", f: "A mão tem 9. Toque no 8 para somar.", depois: "Deu 17, e só cabe até 15. Ficou 1, e acendeu um aviso." },
    { t: "iso", modo: "desvio", f: "O aviso está aceso. Toque no chip e veja o caminho.", depois: "Com o aviso aceso, ele pula para outra linha." },
    { t: "escolha", cena: "desvio", q: "E com o aviso apagado, o que ele faz?", op: ["Pula também", "Segue em frente", "Desliga"], certa: 1, ok: "Sem aviso, ele faz a linha de baixo.", err: "Ele só pula com o aviso aceso. Sem aviso, segue em frente." }] },
  { id: "u3f2", nome: "Faça igual", titulo: "9 + 8 no chip", ganho: "Você viu o chip escolher um caminho", guarde: "Status 1 faz o chip pular para outra linha.", prog: P9, telas: [
    { t: "ver", c: 6, f: "O acumulador tem 9. A linha marcada soma 8.", foco: ["a", "alu", "ir"] },
    { t: "passo", c: 6, n: 1, mao: 1, f: "Some. Olhe o acumulador e o Status (o aviso).", foco: ["a", "alu", "s"], depois: "17 é 16 + 1. Ficou 1, e o Status marca 1: passou de 15." },
    { t: "passo", c: 7, n: 1, mao: 1, f: "A linha pergunta: passou de 15? Execute e olhe a receita.", foco: DESVIO, depois: "Status 1: ele pulou para a linha 9." },
    { t: "passo", c: 8, n: 2, mao: 1, f: "Agora ele anota a sobra na gaveta 1.", foco: ["ram", "x", "y"], depois: "A gaveta 1 tem 1. Esse 1 vale 16." },
    { t: "escolha", c: 10, q: "A gaveta 1 vale 16, e o acumulador tem 1. Que número eles formam?", op: ["2", "11", "17"], certa: 2, foco: ["ram", "a"], ok: "16 + 1 = 17. Nada se perdeu.", err: "Some os dois: 16 + 1 = 17." }] },
  { id: "u3f3", nome: "Varie", titulo: "Pula ou não pula?", ganho: "Você previu o caminho do chip", guarde: "Até 15 cabe e ele segue. De 16 em diante, ele pula.", prog: P1, telas: [
    { t: "prever", prog: P1, muda: [2], c: 1, n: 7, q: "Agora a conta é 1 + 8. O chip vai pular para a linha 9?", op: ["Sim", "Não"], val: S_pulo, foco: ["a", "ir", "pc"], ok: "Deu 9, coube. Ele seguiu para a linha de baixo.", err: "1 + 8 = 9 cabe em 15. Sem aviso, ele não pula." },
    { t: "prever", prog: P8, muda: [2], c: 1, n: 6, q: "E 8 + 8 = 16? Quanto fica no acumulador?", op: ["15", "8", "0"], val: s => String(s.a), foco: ["a", "alu", "s"], ok: "16 não cabe. Ficou 0, e o Status avisou.", err: "Ficou 0: as 4 lâmpadas apagaram, e o Status avisou." },
    { t: "prever", prog: P7, muda: [2], c: 1, n: 7, q: "Última: 7 + 8 = 15. Ele pula?", op: ["Não", "Sim"], val: S_pulo, foco: ["a", "ir", "pc"], ok: "15 ainda cabe, então ele segue em frente.", err: "15 ainda cabe, então ele não pula." },
    { t: "escolha", selo: "Relembre: Gavetas e conta", q: "Onde fica o resultado da soma?", op: ["No acumulador", "Na memória de programa", "No PC"], certa: 0, foco: null, ok: "O acumulador é a mão do chip.", err: "Fica no acumulador, a mão do chip." }] },
  { id: "u3f4", nome: "Sem ajuda", titulo: "Siga o caminho", ganho: "Você seguiu o caminho sem ajuda", guarde: "Antes de seguir o caminho, olhe o Status.", prog: P9, telas: [
    { t: "linha", prog: P9, c: 6, q: "Toque na linha que pergunta se passou de 15.", alvo: 6, foco: ["a"], ok: "Ela olha o Status e pula se ele for 1.", dica: "Procure a linha com um ponto de interrogação." },
    { t: "conduza", prog: P9, limpa: 1, c: 6, alvo: 10, f: "Execute linha por linha. Pare assim que a sobra estiver na gaveta 1.", foco: null, depois: "Parou na hora certa: a gaveta 1 tem 1.", cedo: "Ainda não. Olhe a gaveta 1 da RAM.", tarde: "Passou. A sobra já estava anotada antes. Vamos de novo." },
    { t: "linha", prog: P1, c: 7, q: "A conta foi 1 + 8. Que linha ele faz depois da pergunta? Toque nela.", alvo: 7, foco: ["a", "s"], ok: "Coube. Ele seguiu para a linha de baixo.", dica: "Olhe o Status. Com 0, ele não pula." },
    { t: "prever", prog: P8, c: 1, n: 7, q: "Veja os números desta receita. Ela vai pular para a linha 9?", op: ["Não", "Sim"], val: S_pulo, foco: null, ok: "8 + 8 = 16, passou de 15.", err: "8 + 8 = 16 passa de 15. Por isso ele pula." }] },
  { id: "u3f5", nome: "Desafio", titulo: "A sobra perdida", ganho: "Você consertou o caminho", guarde: "Se o caminho pula a linha que anota, a sobra se perde.", prog: PERDE, telas: [
    { t: "passo", prog: PERDE, c: 1, n: 10, acao: "Testar a receita", f: "Esta receita devia anotar na gaveta 1 a sobra de 9 + 8. Teste.", foco: ["ram", "a", "alu", "s"], depois: "A gaveta 1 ficou com 0. A sobra se perdeu." },
    { t: "linha", prog: PERDE, c: 11, q: "Toque na linha errada.", alvo: 6, foco: ["ram"], ok: "Ela pula para o fim sem anotar a sobra.", dica: "Passou de 15. Para onde a receita mandou o chip?" },
    { t: "troca", prog: PERDE, muda: [6], alvo: "1", mede: s => String(s.ram[1]), rotulo: "A gaveta 1 ficou com", q: "Que linha entra no lugar dela?", foco: ["ram", "a", "alu", "s"], op: [{ txt: "Passou de 15? Pule para a linha 9", prog: P9 }, { txt: "Volte para a gaveta 0", prog: VOLTA0 }, { txt: "Pegue o número da gaveta", prog: PEGA }], depois: "Agora a sobra vai para a gaveta 1." },
    { t: "ordem", f: "O que acontece em 9 + 8? Toque na ordem certa.", itens: ["A ULA soma", "Passa de 15", "O Status marca 1", "O chip pula", "Anota a sobra"], ini: "Primeiro a conta precisa acontecer.", depois: "Esse desvio se chama salto (ir para outra linha)." }] }] },
{ id: "u4", titulo: "O ritmo", resumo: "As seis batidas e o caminho da tecla ao visor.", fases: [
  { id: "u4f1", nome: "Conheça", titulo: "O chip tem batida", ganho: "Você sentiu o ritmo do chip", guarde: "Cada linha da receita gasta seis batidas do clock.", prog: CERTA, telas: [
    { t: "iso", modo: "banda", f: "O chip segue uma batida, como uma banda. Toque na que brilha.", depois: "Seis batidas, e a soma ficou pronta." },
    { t: "escolha", cena: "banda", q: "Quantas batidas o chip gasta em uma linha da receita?", op: ["1", "4", "6"], certa: 2, ok: "Quem marca a batida é o clock (relógio do chip).", err: "São 6. Quem marca a batida é o clock (relógio do chip)." },
    { t: "iso", modo: "volta", f: "Toque na tecla que brilha. Siga o número até o visor.", depois: "2 da tecla + 3 da gaveta: o visor mostra 5." }] },
  { id: "u4f2", nome: "Faça igual", titulo: "Uma linha, seis batidas", ganho: "Você deu as seis batidas", guarde: "T0 lê, T1 calcula, T3 guarda. Depois vem a próxima linha.", prog: CERTA, telas: [
    { t: "ver", c: 8, f: "Este é o clock (relógio do chip). As batidas vão de T0 a T5.", foco: ["clk"] },
    { t: "pulso", c: 8, m: 0, mao: 1, f: "Batida T0: ler. Olhe o 3 da gaveta e o 5 do acumulador.", foco: ["clk", "ram", "pmux", "nmux", "alu", "a"], depois: "Os dois números chegaram à ULA." },
    { t: "pulso", c: 8, m: 1, mao: 1, f: "Batida T1: calcular.", foco: ["clk", "pmux", "nmux", "alu", "a"], depois: "A ULA já mostra 8, mas o acumulador ainda tem 5." },
    { t: "pulso", c: 8, m: 2, mn: 2, mao: 1, f: "Batidas T2 (gravar) e T3 (guardar).", foco: ["clk", "alu", "a", "ram"], depois: "T3 guardou o 8. Em T2, esta linha não grava na RAM." },
    { t: "pulso", c: 8, m: 4, mn: 2, mao: 1, f: "Batidas T4 e T5: buscar e preparar a próxima linha.", foco: ["clk", "rom", "pc", "ir"], depois: "A próxima linha já está na caixa Instrução." },
    { t: "escolha", q: "Em que batida o acumulador recebeu o 8?", op: ["T0", "T3", "T5"], certa: 1, foco: ["clk", "a"], ok: "T0 lê, T1 calcula e T3 guarda.", err: "Foi em T3. T0 lê, T1 calcula e T3 guarda." }] },
  { id: "u4f3", nome: "Varie", titulo: "Mude a tecla", ganho: "Você previu o visor", guarde: "A receita é a mesma. Mudou a tecla, mudou o visor.", prog: TECLA, telas: [
    { t: "tecla", c: 4, k: 0, tecla: 1, f: "Receita nova: ler a tecla, somar 3 e mostrar. Pressione a tecla que vale 2.", foco: ["kp"], depois: "K2 está pressionada. O chip ainda não leu." },
    { t: "prever", c: 4, n: 5, k: 2, visor: true, q: "Tecla 2 + gaveta 3. O que o visor vai mostrar?", op: ["3", "5", "2"], val: visor, foco: CAMINHO, ok: "2 + 3 = 5. O número foi da tecla ao visor.", err: "2 da tecla + 3 da gaveta = 5." },
    { t: "prever", c: 4, n: 5, k: 4, visor: true, q: "Troquei para a tecla 4. E agora?", op: ["7", "4", "5"], val: visor, foco: CAMINHO, ok: "4 + 3 = 7. A receita é a mesma; mudou a entrada.", err: "4 da tecla + 3 da gaveta = 7." },
    { t: "prever", c: 4, n: 5, k: 5, visor: true, q: "Teclas 1 e 4 juntas. O que aparece?", op: ["3", "5", "8"], val: visor, foco: CAMINHO, ok: "1 + 4 = 5, e 5 + 3 = 8.", err: "As teclas valem 1 + 4 = 5. Com o 3, dá 8." },
    { t: "escolha", selo: "Relembre: Não coube!", q: "Qual é o maior número que cabe em 4 bits?", op: ["9", "16", "15"], certa: 2, foco: null, ok: "8 + 4 + 2 + 1 = 15.", err: "8 + 4 + 2 + 1 = 15. O 16 já não cabe." }] },
  { id: "u4f4", nome: "Sem ajuda", titulo: "Velocidade real", ganho: "Você controlou o chip em velocidade real", guarde: "O chip faz passos simples, mas faz 50 mil por segundo.", prog: CERTA, telas: [
    { t: "prever", prog: CERTA, c: 8, m: 2, mn: 2, q: "O chip já calculou em T1. Quanto o acumulador vai ter depois de T3?", op: ["5", "8", "3"], val: hx, foco: null, ok: "T3 guarda o resultado da ULA.", err: "T3 guarda o resultado da ULA: 8." },
    { t: "escolha", prog: CERTA, c: 9, q: "São 300 mil batidas por segundo, 6 por linha. Quantas linhas por segundo?", op: ["300 mil", "6", "50 mil"], certa: 2, foco: null, ok: "300 mil ÷ 6 = 50 mil linhas por segundo.", err: "Divida: 300 mil ÷ 6 = 50 mil." },
    { t: "rodar", prog: TECLA, c: 9, k: 0, teclas: [1], alvo: s => visor(s) === "5", visor: true, f: "O chip está correndo. Descubra a tecla que faz aparecer 5.", foco: CAMINHO, depois: "2 + 3 = 5, a 50 mil linhas por segundo." }] },
  { id: "u4f5", nome: "Desafio", titulo: "Da tecla ao visor", ganho: "Você entendeu o chip inteiro", guarde: "O número entra pela tecla, passa pela conta e sai no visor.", prog: SO3, telas: [
    { t: "passo", prog: SO3, c: 4, n: 5, k: 2, visor: true, acao: "Testar a receita", f: "A tecla 2 está pressionada. O visor devia mostrar 2 + 3. Teste.", foco: CAMINHO, depois: "Apareceu 3, e não 5. O número da tecla sumiu." },
    { t: "linha", prog: SO3, c: 9, k: 2, visor: true, q: "Toque na linha errada.", alvo: 5, foco: ["a"], ok: "Ela pegou o 3 e apagou o 2 que estava na mão.", dica: "O 2 da tecla estava na mão. Que linha colocou outro número lá?" },
    { t: "troca", prog: SO3, k: 2, visor: true, muda: [5], alvo: "5", q: "Que linha entra no lugar dela?", foco: CAMINHO, op: [{ txt: "Leia as teclas", prog: LE2 }, { txt: "Some com o número da gaveta", prog: TECLA }, { txt: "Aponte para a gaveta 1", prog: APONTA }], depois: "Agora ele soma a tecla com a gaveta." },
    { t: "rodar", prog: TECLA, c: 9, k: 0, teclas: [1, 2], alvo: s => visor(s) === "9", visor: true, f: "Velocidade real. Ache as teclas que fazem aparecer 9.", foco: CAMINHO, depois: "2 + 4 = 6, e 6 + 3 = 9." },
    { t: "ordem", f: "Monte o caminho do número, da tecla ao visor.", itens: ["Tecla", "Acumulador", "ULA (soma)", "Visor"], ini: "Comece por onde o número entra.", depois: "Entrada, regra e saída: você sabe ler um chip por dentro." }] }] }];
