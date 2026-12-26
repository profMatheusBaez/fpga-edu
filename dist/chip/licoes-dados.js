// Conteudo das licoes: so' dados. O motor esta' em licoes.js. Um cenario unico: a calculadora de bolso.
// Tela: { t: tipo, f: frase, foco: blocos acesos, n: instrucoes a executar, ... }. "prever": a resposta certa vem do chip (val), nao daqui.
const hx = v => v.toString(16).toUpperCase();
export const SOMA = { nome: "licao_soma", linhas: [
  ["LDX 0", "Abra o armário 0"], ["TCY 0", "Aponte para a gaveta 0"], ["TCMIY 5", "Guarde 5 e aponte para a próxima"], ["TCMIY 3", "Guarde 3 e aponte para a próxima"], ["TCY 0", "Volte para a gaveta 0"],
  ["TMA", "Pegue o número da gaveta"], ["TCY 1", "Aponte para a gaveta 1"], ["AMAAC", "Some com o número da gaveta"], ["YNEA", "Ligue o visor"], ["TDO", "Mostre no visor"], ["FIM BR FIM", "Fique aqui"]] };
export const CARRY = { nome: "licao_carry", linhas: [
  ["LDX 0", "Abra o armário 0"], ["TCY 0", "Aponte para a gaveta 0"], ["TCMIY 9", "Guarde 9 e aponte para a próxima"], ["TCY 0", "Volte para a gaveta 0"], ["TMA", "Pegue o número da gaveta"], ["A8AAC", "Some 8"], ["BR SIM", "Passou de 15? Pule para a linha 9"], ["FIM BR FIM", "Fique aqui"],
  ["SIM TCY 1", "Aponte para a gaveta 1"], ["TCMIY 1", "Guarde 1: houve sobra"], ["BR FIM", "Vá para a linha 8"]] };
export const DECIDE = { nome: "licao_decide", linhas: [
  ["TCY 0", "Aponte para a luz R0"], ["LACO KNEZ", "Alguma tecla pressionada?"], ["BR LIGA", "Se sim, pule para a linha 6"], ["RSTR", "Apague a luz"], ["BR LACO", "Volte para a linha 2"], ["LIGA SETR", "Acenda a luz"], ["BR LACO", "Volte para a linha 2"]] };
export const TUDO = { nome: "licao_tudo", linhas: [
  ["LDX 0", "Abra o armário 0"], ["TCY 1", "Aponte para a gaveta 1"], ["TCMIY 3", "Guarde 3"], ["LACO TKA", "Leia as teclas"], ["TCY 1", "Aponte para a gaveta 1"], ["AMAAC", "Some com o número da gaveta"], ["YNEA", "Ligue o visor"], ["TDO", "Mostre no visor"], ["BR LACO", "Volte para a linha 4"]] };

export const LIMPA = { nome: "licao_limpa", asm: "      PAGE 15\n" + [0, 1, 2, 3].map(f => `      LDX ${f}\n      TCY 15\n      CLA\nZ${f}    TAM\n      DYN\n      BR Z${f}\n`).join("") + "FIM   BR FIM\n" };

export const LICOES = [
  { id: 1, titulo: "Por dentro da calculadora", resumo: "Da tecla ao visor, quem faz a conta?", cor: "#a9d86e", edu: "Módulo 1, Bits e portas lógicas", prog: SOMA, telas: [
    { t: "calc", f: "Faça 5 + 3 na calculadora. Toque na tecla que brilha." },
    { t: "abrir", f: "Por dentro, um chip fica entre as teclas e o visor." },
    { t: "ver", f: "Aqui o chip sente as teclas.", zona: ["Entrada", "#6db7ff"], foco: ["kp"] },
    { t: "ver", f: "Aqui ele guarda números e faz contas.", zona: ["Regra", "#c9a2ff"], foco: ["rom", "pc", "ir", "dec", "ram", "x", "y", "pmux", "nmux", "alu", "a", "s"] },
    { t: "ver", f: "Daqui os sinais vão para o visor.", zona: ["Saída", "#a9d86e"], foco: ["o", "opla", "opad"] },
    { t: "passo", c: 1, n: 10, f: "Agora o chip vai fazer 5 + 3. Toque e acompanhe as luzes.", depois: "Dez instruções (ordens simples) e o 8 apareceu.", visor: true, acao: "Fazer a conta" },
    { t: "escolha", q: "Por onde o chip sente a tecla?", op: ["Pelo visor", "Pelas entradas das teclas (K)", "Pela RAM"], certa: 1, ok: "K são as entradas das teclas.", err: "As teclas chegam pelas entradas K. As saídas vão para o visor." }] },
  { id: 2, titulo: "A receita", resumo: "Como o chip sabe o que fazer?", cor: "#ff8b73", edu: "Módulo 10, Flip-flops e registradores", prog: SOMA, telas: [
    { t: "receita", f: "O chip não pensa. Ele segue uma receita, uma linha por vez." },
    { t: "ver", c: 1, f: "A receita mora na memória de programa. Cada linha é uma instrução (ordem simples).", foco: ["rom"] },
    { t: "ver", c: 1, f: "O PC é o dedo na receita: marca a próxima linha.", foco: ["rom", "pc"] },
    { t: "passo", c: 1, n: 1, f: "Execute a primeira linha e olhe o PC.", foco: ["rom", "pc", "ir"], depois: "O dedo andou sozinho para a linha seguinte." },
    { t: "passo", c: 2, n: 2, f: "Mais duas linhas. Olhe o número do PC.", foco: ["rom", "pc", "ir"], depois: "O PC andou duas linhas. Ele sempre marca a próxima." },
    { t: "escolha", q: "O PC marca 5. O que o chip faz em seguida?", op: ["Volta ao início", "Desliga", "A linha 5 da receita"], certa: 2, ok: "O chip sempre vai para a linha que o PC marca.", err: "Ele faz a linha 5: o PC marca a próxima linha." },
    { t: "prever", c: 4, n: 1, q: "Olhe a receita. O que vem depois de guardar o 3?", op: ["Pegue o número da gaveta", "Mostre no visor", "Volte para a gaveta 0"], val: (s, d, t) => t, foco: ["rom", "pc", "ir", "dec"], ok: "A linha seguinte já está pronta na Instrução.", err: "O chip segue a receita em ordem: depois vem voltar para a gaveta 0." }] },
  { id: 3, titulo: "As gavetas", resumo: "Onde ficam o 5 e o 3?", cor: "#5cd2cf", edu: "Módulo 10, Flip-flops e registradores", prog: SOMA, telas: [
    { t: "gavetas", f: "Para somar, o chip precisa guardar o 5 e o 3. Ele usa gavetas." },
    { t: "ver", c: 3, f: "A RAM (memória que muda) tem 64 gavetas. São 4 armários com 16.", foco: ["ram"], todas: 1 },
    { t: "ver", c: 3, f: "X escolhe o armário. Y escolhe a gaveta. A moldura dourada mostra qual.", foco: ["ram", "x", "y"], todas: 1 },
    { t: "passo", c: 3, n: 1, f: "Guarde o 5 na gaveta 0.", foco: ["ram", "x", "y", "cki"], depois: "O 5 entrou na gaveta 0, e Y já aponta para a 1." },
    { t: "prever", c: 4, n: 1, q: "O 3 vai entrar na gaveta 1. Para onde Y vai apontar depois?", op: ["Gaveta 2", "Gaveta 0", "Gaveta 3"], val: s => "Gaveta " + s.y, foco: ["ram", "x", "y", "cki"], ok: "Esta linha guarda e já marca a próxima gaveta.", err: "Esta linha guarda e já marca a próxima: da 1 para a 2." },
    { t: "escolha", c: 5, q: "Qual o maior número que cabe em uma gaveta de 4 bits?", op: ["9", "15", "16"], certa: 1, bits: 15, ok: "Quatro bits ligados: 8 + 4 + 2 + 1 = 15.", err: "Some os quatro bits ligados: 8 + 4 + 2 + 1 = 15." }] },
  { id: 4, titulo: "A conta", resumo: "O 5 e o 3 se encontram.", cor: "#c9a2ff", edu: "Módulo 7, O somador", prog: SOMA, telas: [
    { t: "ver", c: 6, f: "O 5 e o 3 já estão nas gavetas. Vamos somar?", foco: ["ram", "x", "y"] },
    { t: "passo", c: 6, n: 1, f: "Primeiro, pegue o 5 da gaveta 0.", foco: ["ram", "pmux", "nmux", "alu", "a", "x", "y"], depois: "O 5 foi copiado para o acumulador (o número que está na mão)." },
    { t: "escolha", c: 7, q: "O 5 foi copiado. O que ficou na gaveta 0?", op: ["Continua o 5", "Ficou vazia", "Virou 0"], certa: 0, foco: ["ram", "a", "x", "y"], ok: "Ler não apaga. A gaveta continua com o 5.", err: "Olhe a RAM: o 5 continua lá. Ler não apaga." },
    { t: "passo", c: 7, n: 1, f: "Agora aponte para a gaveta 1, onde está o 3.", foco: ["ram", "x", "y"], depois: "Y vale 1. O chip está de olho no 3." },
    { t: "prever", c: 8, n: 1, q: "A ULA (peça que faz contas) vai somar a mão com a gaveta. Quanto fica no acumulador?", op: ["3", "8", "5"], val: s => hx(s.a), foco: ["ram", "pmux", "nmux", "alu", "a", "x", "y"], ok: "O 3 da gaveta e o 5 da mão se encontraram na ULA.", err: "A mão tinha 5 e a gaveta tinha 3: 5 + 3 = 8." },
    { t: "passo", c: 9, n: 2, f: "Falta mostrar. Mande o 8 para o visor.", foco: ["a", "s", "sl", "o", "opla", "opad"], visor: true, depois: "O visor acendeu os sete traços do 8." }] },
  { id: 5, titulo: "Não coube!", resumo: "E se a conta passar de 15?", cor: "#e8bd62", edu: "Módulo 2, Números binários", prog: CARRY, telas: [
    { t: "bits", f: "O chip conta com 4 lâmpadas. Acenda todas para achar o maior número.", alvo: 15, depois: "15 é o limite. Para 16 faltaria uma lâmpada." },
    { t: "ver", c: 6, f: "O acumulador tem 9. A receita manda somar 8.", foco: ["a", "alu", "pmux", "nmux", "s"] },
    { t: "prever", c: 6, n: 1, q: "9 + 8 = 17, mas só cabe até 15. O que sobra no acumulador?", op: ["15", "0", "1"], val: s => String(s.a), foco: ["a", "alu", "pmux", "nmux", "cki", "s"], ok: "17 é 16 + 1. O 1 ficou, e o 16 virou um aviso.", err: "17 é 16 + 1. Fica o 1, e o 16 vira um aviso." },
    { t: "ver", c: 7, f: "O aviso se chama carry (vai um). Ele deixou o Status em 1.", foco: ["alu", "s", "a"] },
    { t: "passo", c: 7, n: 1, f: "O chip pergunta: passou de 15? Veja o PC pular.", foco: ["ir", "pc", "rom", "s", "pa", "pb"], depois: "Status era 1, então ele pulou para a linha 9." },
    { t: "passo", c: 8, n: 2, f: "Agora ele anota a sobra na gaveta 1.", foco: ["ram", "x", "y", "cki"], depois: "Gaveta 1 com 1 vale 16. Com o 1 do acumulador, dá 17." }] },
  { id: 6, titulo: "Decidir", resumo: "Como o chip escolhe um caminho?", cor: "#6db7ff", edu: "Módulo 12, Máquina de estados", prog: DECIDE, telas: [
    { t: "caminho", f: "Alguém pressionou uma tecla? Sim ou não: dois caminhos." },
    { t: "passo", c: 2, n: 1, k: 0, f: "Nenhuma tecla pressionada. O chip vai olhar.", foco: ["kp", "cki", "pmux", "nmux", "alu", "s"], depois: "K é zero, então o Status ficou 0: a resposta é não." },
    { t: "prever", c: 3, n: 1, k: 0, q: "Com Status 0, o chip pula para a linha 6?", op: ["Sim", "Não"], val: (s, d) => d(s.ir) === "RSTR" ? "Não" : "Sim", foco: ["s", "pc", "rom", "ir"], ok: "Com 0 ele segue para a linha de baixo.", err: "Só pula quando o Status é 1. Com 0 ele segue em frente." },
    { t: "tecla", c: 6, k: 0, f: "Agora deixe a tecla K1 pressionada. Toque nela.", foco: ["kp"], depois: "O sinal da tecla chegou à entrada K1." },
    { t: "passo", c: 6, n: 1, k: 1, f: "O chip olha de novo.", foco: ["kp", "cki", "pmux", "nmux", "alu", "s"], depois: "K não é zero. Status 1: a resposta é sim." },
    { t: "prever", c: 7, n: 1, k: 1, q: "E agora, para onde ele vai?", op: ["Acender a luz", "Apagar a luz", "Ficar parado"], val: (s, d) => d(s.ir) === "SETR" ? "Acender a luz" : "Apagar a luz", foco: ["s", "pc", "rom", "ir"], ok: "Status 1: ele pulou para a linha 6.", err: "Status 1 faz pular para a linha 6, que acende a luz." },
    { t: "passo", c: 8, n: 1, k: 1, f: "Execute e olhe a saída R0.", foco: ["r", "y"], depois: "A luz R0 acendeu. Status 0 segue, Status 1 pula." }] },
  { id: 7, titulo: "O ritmo", resumo: "O que acontece dentro de uma instrução?", cor: "#ff9d5c", edu: "Módulo 9, Tempo e memória", prog: SOMA, telas: [
    { t: "ritmo", f: "Uma banda toca junto porque segue a batida. O chip também tem uma." },
    { t: "ver", c: 8, f: "A batida é o clock (relógio). Seis batidas, T0 a T5, fazem uma instrução.", foco: ["clk"] },
    { t: "pulso", c: 8, m: 0, f: "Batida T0: ler. O 3 sai da gaveta e o 5 sai da mão.", foco: ["clk", "ram", "pmux", "nmux", "alu", "a", "x", "y"], depois: "O 3 e o 5 estão na porta da ULA." },
    { t: "pulso", c: 8, m: 1, f: "Batida T1: calcular.", foco: ["clk", "pmux", "nmux", "alu", "a"], depois: "A ULA já mostra 8, mas a mão ainda tem 5." },
    { t: "prever", c: 8, m: 2, mn: 2, q: "Faltam T2 (gravar) e T3 (guardar). Quanto vai ficar no acumulador?", op: ["5", "3", "8"], val: s => hx(s.a), foco: ["clk", "alu", "a", "s"], ok: "T3 guardou o 8. Em T2, esta instrução não grava nada.", err: "T3 guarda o resultado da ULA: 8." },
    { t: "pulso", c: 8, m: 4, mn: 2, f: "Batidas T4 e T5: preparar a próxima linha da receita.", foco: ["clk", "rom", "pc", "ir", "dec"], depois: "A próxima instrução já está pronta. Nada de esperar!" },
    { t: "escolha", c: 9, q: "A 300 mil batidas por segundo, quantas instruções ele faz por segundo?", op: ["300 mil", "50 mil", "6"], certa: 1, ok: "300 mil ÷ 6 batidas = 50 mil instruções.", err: "Cada instrução gasta 6 batidas: 300 mil ÷ 6 = 50 mil." }] },
  { id: 8, titulo: "Tudo junto", resumo: "Da tecla ao visor, você no controle.", cor: "#f2d06b", edu: "Módulo 12, Máquina de estados", prog: TUDO, telas: [
    { t: "ver", c: 4, f: "Nova receita: ler as teclas, somar 3 e mostrar. Sem parar.", foco: null },
    { t: "tecla", c: 4, k: 0, tecla: 1, f: "As teclas valem 1, 2, 4 e 8. Pressione a que vale 2.", foco: ["kp"], depois: "K2 está pressionada. O chip ainda não leu." },
    { t: "prever", c: 4, n: 5, k: 2, q: "2 da tecla + 3 da gaveta. O que o visor vai mostrar?", op: ["3", "5", "2"], val: s => String(s.a), visor: true, foco: null, ok: "Tecla, acumulador, gaveta, ULA e visor: você viu o caminho todo.", err: "O 2 da tecla encontrou o 3 da gaveta: 2 + 3 = 5." },
    { t: "rodar", c: 9, k: 0, f: "Agora em velocidade real. Descubra as teclas que mostram 8.", alvo: s => (s.o & 15) === 8 && s.sl === 1, visor: true, foco: ["kp", "alu", "a", "o", "opla", "opad", "ram"], depois: "1 + 4 = 5, e 5 + 3 = 8. Cinquenta mil instruções por segundo!" },
    { t: "ordem", f: "Monte o caminho do número. Toque na ordem certa.", itens: ["Tecla", "Acumulador", "ULA (soma)", "Visor"], depois: "Você já sabe ler o chip por dentro." }] },
];
export const fonte = p => "      PAGE 15\n" + p.linhas.map(([c]) => { const m = c.match(/^([A-Z]+) ((?:KNEZ|SETR|TKA|TCY|BR)\b.*)$/), rot = m && !["LDX", "TCY", "TCMIY", "BR"].includes(m[1]); return rot ? m[1].padEnd(6) + m[2] : "      " + c; }).join("\n") + "\n";
