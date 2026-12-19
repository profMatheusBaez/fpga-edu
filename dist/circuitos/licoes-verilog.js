// Módulo 14: do circuito ao Verilog (4 blocos de 5 fases).
// Cada linha do código: [texto, zona (e = ENTRADA, r = REGRA, s = SAÍDA), explicação curta].
// O espaço ▢ é a lacuna que o aluno completa. Pinos: só os conferidos (H11 clock, L14 LED).
const porta = (expr, ent = ['a', 'b'], extra = {}) => ({
  linhas: [
    ['module luz (', '', 'abre a caixa do circuito'],
    ...ent.map((n, k) => [`  input  ${n},`, 'e', `o botão ${n}`]),
    ['  output led', 's', 'a luzinha'],
    [');', '', ''],
    [`  assign led = ${expr};`, 'r', 'a regra que decide o LED'],
    ['endmodule', '', 'fecha a caixa'],
  ],
  sim: { tipo: 'porta', ent, expr },
  ...extra,
});
const conta = (bit = '0', bits = 3) => ({
  linhas: [
    ['module conta (', '', 'abre a caixa'],
    ['  input  clk,', 'e', 'o clock (os pulsos)'],
    ['  output led', 's', 'a luzinha'],
    [');', '', ''],
    [`  reg [${bits}:0] cont;`, 'r', `reg = memória: ${bits + 1} caixinhas, do ${bits} ao 0`],
    ['  always @(posedge clk)', 'r', 'a cada pulso do clock...'],
    ['    cont <= cont + 1;', 'r', '...cont recebe mais 1'],
    [`  assign led = cont[${bit}];`, 'r', 'o LED segue uma caixinha do cont'],
    ['endmodule', '', 'fecha a caixa'],
  ],
  sim: { tipo: 'cont', n: bits + 1, bit },
});
const pisca = (clk = 'posedge') => ({
  linhas: [
    ['module pisca (', '', 'abre a caixa'],
    ['  input  clk,', 'e', 'o clock (27 milhões de pulsos por segundo)'],
    ['  output led', 's', 'o LED da placa'],
    [');', '', ''],
    ['  reg [24:0] cont;', 'r', 'reg = memória: 25 caixinhas, do 24 ao 0'],
    [`  always @(${clk} clk)`, 'r', 'a cada pulso do clock...'],
    ['    cont <= cont + 1;', 'r', '...conta mais 1'],
    ['  assign led = cont[24];', 'r', 'o LED segue o bit 24 (bem lento)'],
    ['endmodule', '', 'fecha a caixa'],
  ],
});
const pinos = (clk = 'H11', led = 'L14') => ({
  titulo: 'arquivo de pinos (.cst): em qual pino fica cada nome',
  linhas: [
    [`IO_LOC "clk" ${clk};`, 'e', 'o clock chega neste pino'],
    [`IO_LOC "led" ${led};`, 's', 'o LED está neste pino'],
  ],
});

export const COD = {
  and: porta('a & b'), or: porta('a | b'), xor: porta('a ^ b'), not: porta('~a', ['a']),
  conta: { ...conta('0'), sim: { tipo: 'cont', n: 4, bit: '0' } },
  pisca: pisca(), cst: pinos(),
};

const C = (titulo, nome, frase, figura) => ({ tipo: 'conceito', titulo, nome, frase, figura });
const E = (instr, ops, certa, ok, erro, extra = {}) => ({ tipo: 'escolha', instr, ops: ops.map(o => [o, 'txt']), certa, ok, erro, ...extra });
const L = (instr, cod, certo, ok, erro, extra = {}) => ({ tipo: 'codigo', modo: 'linha', instr, cod, certo, ok, erro, ...extra });
const Q = (instr, cod, ops, certo, ok, erro, extra = {}) => ({ tipo: 'codigo', modo: 'lacuna', instr, cod, ops, certo, ok, erro, ...extra });
const T = (instr, cod, alvo, ok, extra = {}) => ({ tipo: 'codigo', modo: 'testar', instr, cod, alvo, ok, erro: '', ...extra });

// linhas do código da porta: 0 module, 1 input a, 2 input b, 3 output led, 4 ), 5 assign, 6 endmodule
export const MODULO_VMOD = {
  id: 'vmod', titulo: 'module, input e output', historia: 'O circuito escrito com palavras', capa: 'verilog',
  fases: [
    { nome: 'Conheça', micro: 'O circuito em palavras', ganho: 'Você achou a SAÍDA no código', telas: [
      C('Até agora você montou circuitos clicando.', 'VERILOG (o circuito escrito com palavras)', 'A placa não entende desenho. O mesmo circuito, escrito com palavras, se chama <b>Verilog</b>.', 'codcirc-and'),
      L('É o mesmo circuito, escrito. Clique na linha da SAÍDA (o LED).', COD.and, 3, 'Isso! output led: o LED é a SAÍDA.', 'Procure a linha com a palavra led e a etiqueta verde.', { zonas: true }),
    ] },
    { nome: 'Faça igual', micro: 'input = ENTRADA', ganho: 'Você leu as zonas', telas: [
      C('Cada palavra tem um papel.', '<code>input</code> (entrada) e <code>output</code> (saída)', '<b>input</b> quer dizer ENTRADA. <b>output</b> quer dizer SAÍDA. São as mesmas zonas que você já conhece.', 'cod-and'),
      L('Clique na linha do botão b (uma ENTRADA).', COD.and, 2, 'Isso! input b: o botão b entra no circuito.', 'Procure input b.', { zonas: true }),
      L('Agora clique na linha da REGRA (a que decide o LED).', COD.and, 5, 'Isso! A linha assign é a REGRA.', 'É a linha roxa, com a palavra assign.', { zonas: true }),
    ] },
    { nome: 'Varie', micro: 'module = a caixa', ganho: 'Você achou a caixa', telas: [
      C('E a primeira palavra?', '<code>module</code> (a caixa do circuito)', '<b>module</b> abre a caixa e dá um nome ao circuito (aqui: luz). <b>endmodule</b> fecha a caixa.', 'cod-and'),
      L('Sem as cores: clique na linha que abre a caixa.', COD.and, 0, 'Isso! module luz abre a caixa.', 'Procure a palavra module.', { notas: false }),
      L('Agora clique na linha que fecha a caixa.', COD.and, 6, 'Isso! endmodule fecha a caixa.', 'Procure a palavra endmodule.', { notas: false }),
    ] },
    { nome: 'Sem ajuda', micro: 'Sem cores e sem notas', ganho: 'Você lê sem ajuda', telas: [
      L('Sem ajuda: clique numa ENTRADA.', COD.or, [1, 2], 'Isso! input é ENTRADA.', 'Procure a palavra input.', { notas: false }),
      L('Sem ajuda: clique na SAÍDA.', COD.or, 3, 'Isso! output é SAÍDA.', 'Procure a palavra output.', { notas: false }),
    ] },
    { nome: 'Desafio', micro: 'Complete as palavras', ganho: 'Medalha do module', telas: [
      Q('O LED é ENTRADA ou SAÍDA? Complete a linha.', { ...COD.and, linhas: COD.and.linhas.map((l, i) => (i === 3 ? ['  ▢ led', 's', 'a luzinha'] : l)) }, ['input', 'output'], 'output', 'Isso! O LED mostra o resultado: output.', 'O LED mostra o resultado para fora. Ele entra ou sai do circuito?', { notas: false }),
      Q('E o botão a? Complete a linha.', { ...COD.and, linhas: COD.and.linhas.map((l, i) => (i === 1 ? ['  ▢ a,', 'e', 'o botão a'] : l)) }, ['input', 'output'], 'input', 'Isso! O botão entra no circuito: input.', 'O botão manda o bit para dentro.', { notas: false }),
      C('Guarde isso!', 'A CAIXA DO VERILOG', '<b>input</b> = ENTRADA · <b>assign</b> = REGRA · <b>output</b> = SAÍDA. Tudo dentro de <b>module</b> … <b>endmodule</b>.', 'cod-and'),
    ] },
  ],
};

export const MODULO_VASSIGN = {
  id: 'vassign', titulo: 'assign com & | ~ ^', historia: 'A regra em uma linha', capa: 'verilog',
  fases: [
    { nome: 'Conheça', micro: 'assign = a regra', ganho: 'Você testou o assign', telas: [
      C('A linha da REGRA.', '<code>assign</code> (ligar a saída numa regra)', '<b>assign</b> liga o LED a uma regra. Ela vale o tempo todo, como um fio com uma porta no meio.', 'codcirc-and'),
      T('Teste o código: acenda o LED.', COD.and, (st, led) => led === 1, 'Isso! & é o E (AND): precisa dos dois botões.', { zonas: true }),
    ] },
    { nome: 'Faça igual', micro: '& é o E', ganho: 'Você escreveu o E', telas: [
      C('Cada porta virou um símbolo.', 'SÍMBOLOS DAS PORTAS', 'No Verilog, cada porta que você conhece tem um <b>símbolo</b> de teclado.', 'simbolos'),
      Q('O LED deve acender só com os DOIS botões. Que símbolo vai no espaço?', porta('a ▢ b'), ['&', '|', '^'], '&', 'Isso! & é o E (AND).', 'Teste ao lado: com qual símbolo ele precisa dos dois?', { zonas: true }),
    ] },
    { nome: 'Varie', micro: '| e ~', ganho: 'Você escreveu OU e NÃO', telas: [
      Q('Agora o LED acende com QUALQUER botão. Que símbolo?', porta('a ▢ b'), ['&', '|', '^'], '|', 'Isso! | é o OU (OR).', 'Teste: qual acende com um botão só?', { zonas: true }),
      T('Este código tem o ~ (NÃO). Deixe o LED aceso.', COD.not, (st, led) => led === 1, 'Isso! ~a acende quando a é 0: é o NÃO (NOT).', { inicio: { a: 1 }, zonas: true }),
    ] },
    { nome: 'Sem ajuda', micro: '^ quer diferentes', ganho: 'Você escreveu o XOR', telas: [
      Q('Acende só quando os botões estão DIFERENTES. Que símbolo?', porta('a ▢ b'), ['&', '|', '^'], '^', 'Isso! ^ é o OU exclusivo (XOR).', 'Qual porta gosta de bits diferentes?', { notas: false }),
      E('Em assign led = a | b, com a = 0 e b = 1, o LED…', ['acende', 'apaga'], 0, 'Isso! | (OU) acende com um botão só.', 'O OU precisa de pelo menos um 1.', { figura: 'cod-or' }),
    ] },
    { nome: 'Desafio', micro: 'Duas regras juntas', ganho: 'Medalha do assign', telas: [
      T('Leia a regra e acenda o LED SEM usar o botão c.', porta('(a & b) | c', ['a', 'b', 'c']), (st, led) => led === 1 && st.v.c === 0, 'Isso! Com c = 0, só (a & b) acende: precisa de a e b.', { notas: false }),
      C('Guarde isso!', 'A REGRA EM UMA LINHA', '<b>&</b> = E · <b>|</b> = OU · <b>~</b> = NÃO · <b>^</b> = OU exclusivo. Parênteses vêm primeiro.', 'simbolos'),
    ] },
  ],
};

// linhas do contador: 0 module, 1 clk, 2 led, 3 ), 4 reg, 5 always, 6 cont <= cont + 1, 7 assign, 8 endmodule
const contaQ = conta('▢');
export const MODULO_VALWAYS = {
  id: 'valways', titulo: 'always e o clock', historia: 'A cada pulso do clock', capa: 'verilog',
  fases: [
    { nome: 'Conheça', micro: 'A cada pulso', ganho: 'Você deu pulsos no código', telas: [
      C('Lembra do contador do módulo 11?', '<code>always @(posedge clk)</code> (a cada subida do clock)', '<b>A cada pulso do clock</b>, faça o que vem embaixo. <b>posedge</b> = a subida do pulso.', 'codcirc-conta'),
      T('Teste: dê pulsos até o cont chegar em 3.', COD.conta, st => st.cont === 3, 'Isso! A cada pulso, o cont ganhou mais 1.', { zonas: true }),
    ] },
    { nome: 'Faça igual', micro: '<= recebe', ganho: 'Você achou o contador', telas: [
      C('E o que acontece a cada pulso?', '<code><=</code> (recebe, no pulso do clock)', '<b>reg</b> (memória) guarda o cont. <b>cont <= cont + 1</b>: no pulso, ele ganha <b>mais 1</b>. <b>cont[0]</b> = a caixinha 0.', 'cod-conta'),
      L('Clique na linha que soma 1.', COD.conta, 6, 'Isso! cont <= cont + 1.', 'Procure o + 1.', { zonas: true }),
      L('Agora clique na linha que espera o pulso do clock.', COD.conta, 5, 'Isso! always @(posedge clk).', 'Procure a palavra posedge.', { zonas: true }),
    ] },
    { nome: 'Varie', micro: 'Qual bit vai no LED', ganho: 'Você escolheu o bit lento', telas: [
      Q('Escolha o bit que pisca MAIS DEVAGAR. Teste dando pulsos.', contaQ, ['0', '1', '3'], '3', 'Isso! O bit 3 é o mais alto: muda a cada 8 pulsos.', 'Dê vários pulsos e veja qual caixinha muda menos.', { zonas: true }),
      E('O cont[0] muda a cada pulso. O cont[1] muda a cada…', ['2 pulsos', '1 pulso', '10 pulsos'], 0, 'Isso! Cada bit divide por 2, como no divisor de clock.', 'Lembre do divisor: cada bit é 2 vezes mais lento.', { figura: 'cod-conta' }),
    ] },
    { nome: 'Sem ajuda', micro: '27 milhões por segundo', ganho: 'Você pensou na placa', telas: [
      E('A placa dá 27 milhões de pulsos por segundo. Com o LED no cont[0], o que você vê?', ['O LED parece sempre aceso: pisca rápido demais', 'Uma piscada por segundo'], 0, 'Isso! Rápido demais para o olho.', 'O cont[0] muda a cada pulso. São 27 milhões por segundo!'),
      E('Para o LED piscar devagar, ele vai num bit…', ['bem alto, como cont[24]', 'baixo, como cont[0]'], 0, 'Isso! Quanto mais alto o bit, mais devagar.', 'Bit alto = muitas divisões por 2.'),
    ] },
    { nome: 'Desafio', micro: 'Quantas caixinhas', ganho: 'Medalha do always', telas: [
      Q('O cont precisa das caixinhas de 0 até 24. O que vai no espaço?', { linhas: [['  reg [▢:0] cont;', 'r', 'as caixinhas do cont']] }, ['24', '25', '3'], '24', 'Isso! [24:0] vai do 24 até o 0: são 25 caixinhas.', 'Escreve-se [maior:menor]. Qual é a maior caixinha?'),
      C('Guarde isso!', 'O RELÓGIO NO CÓDIGO', '<b>always @(posedge clk)</b> = a cada pulso. <b><=</b> = recebe. <b>cont[24]</b> = um bit bem lento para o LED.', 'cod-pisca'),
    ] },
  ],
};

// linhas do pisca: 0 module, 1 clk, 2 led, 3 ), 4 reg, 5 always, 6 cont <=, 7 assign, 8 endmodule
export const MODULO_VPISCA = {
  id: 'vpisca', titulo: 'Lendo o pisca-pisca', historia: 'O código que vai para a placa', capa: 'verilog',
  fases: [
    { nome: 'Conheça', micro: 'O pisca-pisca inteiro', ganho: 'Você leu o pisca-pisca', telas: [
      C('Este é o pisca-pisca inteiro.', 'O PISCA-PISCA EM VERILOG', 'Tudo o que você aprendeu em 9 linhas: ENTRADA (clk), REGRA (o contador) e SAÍDA (led).', 'cod-pisca'),
      L('Clique na ENTRADA do pisca-pisca.', COD.pisca, 1, 'Isso! O clock de 27 MHz entra pelo clk.', 'Procure input.', { zonas: true }),
    ] },
    { nome: 'Faça igual', micro: 'Os pinos', ganho: 'Você ligou o clock no pino', telas: [
      C('Mas em qual pino fica o clk?', '<code>IO_LOC</code> (em qual pino fica)', 'Um arquivo separado diz <b>em qual pino</b> fica cada nome. Lembra? Clock no <b>H11</b>, LED no <b>L14</b>.', 'cod-cst'),
      Q('Complete: o clock fica no pino…', pinos('▢', 'L14'), ['H11', 'L14', 'A1'], 'H11', 'Isso! O relógio de 27 MHz da placa chega no H11.', 'Lembre da batalha naval: linha H, coluna 11.', { zonas: true }),
    ] },
    { nome: 'Varie', micro: 'O pino do LED', ganho: 'Você ligou o LED no pino', telas: [
      Q('E o LED fica no pino…', pinos('H11', '▢'), ['H11', 'L14', 'A1'], 'L14', 'Isso! O LED está no L14.', 'O LED está na linha L.', { zonas: true }),
      L('No pisca-pisca, clique na linha que conta.', COD.pisca, 6, 'Isso! cont <= cont + 1.', 'Procure o + 1.'),
    ] },
    { nome: 'Sem ajuda', micro: 'Ler e prever', ganho: 'Você previu o pisca', telas: [
      L('Clique na linha que escolhe o bit do LED.', COD.pisca, 7, 'Isso! assign led = cont[24].', 'Procure led = cont.', { notas: false }),
      E('Se trocar cont[24] por cont[23], o LED pisca…', ['2 vezes mais rápido', '2 vezes mais devagar', 'igual'], 0, 'Isso! Um bit abaixo = uma divisão por 2 a menos: pisca 2 vezes mais rápido.', 'Bit mais baixo pisca mais rápido ou mais devagar?', { figura: 'cod-pisca' }),
    ] },
    { nome: 'Desafio', micro: 'Pronto para a placa', ganho: 'Medalha do Verilog', telas: [
      Q('Complete o pisca-pisca: o que vai no espaço?', pisca('▢'), ['posedge', 'led', 'output'], 'posedge', 'Isso! A cada subida do clock.', 'É a palavra que quer dizer subida do pulso (posedge).', { notas: false }),
      E('Para onde vai esse código?', ['Para a placa: vira chavinhas (bitstream) dentro da FPGA', 'Para o Arduino, linha por linha'], 0, 'Isso! A FPGA vira o circuito.', 'Lembre: a FPGA não segue receita, ela vira o circuito.', { figura: 'cod-pisca' }),
      C('Você leu Verilog de verdade!', 'PRONTO PARA A PLACA', 'Este código vai para a placa. Na sala, vamos testar juntos!', 'cod-pisca'),
    ] },
  ],
};
