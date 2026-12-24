// Módulo 14: do circuito ao Verilog (4 blocos de 5 fases). O circuito vem primeiro; cada peça vira uma linha.
// Cada linha do código: [texto, zona (e = ENTRADA, r = REGRA, s = SAÍDA), explicação curta, peça do circuito].
// O espaço ▢ é a lacuna que o aluno completa. Pinos: só os conferidos (H11 clock, L14 LED).
const porta = (expr, ent = ['a', 'b'], extra = {}) => ({
  linhas: [
    ['module luz (', '', 'abre a caixa e dá um nome: luz', 'caixa'],
    ...ent.map(n => [`  input  ${n},`, 'e', `input = entra o botão ${n}`, n]),
    ['  output led', 's', 'output = sai para o LED', 'led'],
    [');', '', '', 'led'],
    [`  assign led = ${expr};`, 'r', 'assign = a regra do LED', 'regra'],
    ['endmodule', '', 'fecha a caixa', 'fim'],
  ],
  sim: { tipo: 'porta', ent, expr },
  ...extra,
});
const conta = (bit = '0', bits = 3) => ({
  linhas: [
    ['module conta (', '', 'abre a caixa', 'caixa'],
    ['  input  clk,', 'e', 'entra o clock', 'clk'],
    ['  output led', 's', 'sai para o LED', 'led'],
    [');', '', '', 'led'],
    [`  reg [${bits}:0] cont;`, 'r', `reg = memória com ${bits + 1} bits`, 'cont'],
    ['  always @(posedge clk)', 'r', 'a cada pulso, cont ganha mais 1', 'soma'],
    ['    cont <= cont + 1;', 'r', 'cont recebe cont + 1', 'soma'],
    [`  assign led = cont[${bit}];`, 'r', 'o LED segue um bit do cont', 'bit'],
    ['endmodule', '', 'fecha a caixa', 'fim'],
  ],
  sim: { tipo: 'cont', n: bits + 1, bit },
});
const pisca = (clk = 'posedge') => ({
  linhas: [
    ['module pisca (', '', 'abre a caixa'],
    ['  input  clk,', 'e', 'entra o clock da placa'],
    ['  output led', 's', 'sai para o LED da placa'],
    [');', '', ''],
    ['  reg [24:0] cont;', 'r', 'memória com 25 bits, do 24 ao 0'],
    [`  always @(${clk} clk)`, 'r', 'a cada pulso do clock'],
    ['    cont <= cont + 1;', 'r', 'conta mais 1'],
    ['  assign led = cont[24];', 'r', 'o LED segue o bit 24, bem lento'],
    ['endmodule', '', 'fecha a caixa'],
  ],
  fig: 'cena-piscaCaminho',
});
const pinos = (clk = 'H11', led = 'L14') => ({
  titulo: 'arquivo de pinos',
  linhas: [
    [`IO_LOC "clk" ${clk};`, 'e', 'o clock chega neste pino'],
    [`IO_LOC "led" ${led};`, 's', 'o LED está neste pino'],
  ],
  fig: 'placa',
});

export const COD = {
  and: porta('a & b'), or: porta('a | b'), xor: porta('a ^ b'), not: porta('~a', ['a']),
  conta: conta('0'), pisca: pisca(), cst: pinos(),
};

const G = (nome, frase, figura, titulo) => ({ tipo: 'conceito', ...(titulo ? { titulo } : {}), nome, frase, figura });
const Z = camadas => ({ tipo: 'zoom', camadas: camadas.map(([titulo, cena, legenda]) => ({ titulo, cena, legenda })) });
const E = (instr, ops, certa, ok, erro, extra = {}) => ({ tipo: 'escolha', instr, ops: ops.map(o => [o, 'txt']), certa, ok, erro, ...extra });
const N = (instr, cod, ok, passos) => ({ tipo: 'codigo', modo: 'nasce', instr, cod, ok, erro: '', certo: [], passos });
const L = (instr, cod, certo, ok, erro, extra = {}) => ({ tipo: 'codigo', modo: 'linha', instr, cod, certo, ok, erro, ...extra });
const Q = (instr, cod, ops, certo, ok, erro, extra = {}) => ({ tipo: 'codigo', modo: 'lacuna', instr, cod, ops, certo, ok, erro, ...extra });
const T = (instr, cod, alvo, ok, extra = {}) => ({ tipo: 'codigo', modo: 'testar', instr, cod, alvo, ok, erro: '', ...extra });
const comLacuna = (cod, i, txt) => ({ ...cod, linhas: cod.linhas.map((l, k) => (k === i ? [txt, ...l.slice(1)] : l)) });

// linhas do código da porta: 0 module, 1 input a, 2 input b, 3 output led, 4 ), 5 assign, 6 endmodule
export const MODULO_VMOD = {
  id: 'vmod', titulo: 'module, input e output', historia: 'O circuito escrito com palavras', capa: 'verilog',
  fases: [
    { nome: 'Conheça', micro: 'Do desenho às palavras', ganho: 'Você escreveu um circuito', telas: [
      Z([['Caio quer saber qual circuito você montou.', 'zapImagem', 'A imagem não abriu. Dá para contar só com palavras?'], ['Dá! O que entra, o que sai e a regra.', 'zapPalavras', 'Caio leu e montou o mesmo circuito.']]),
      N('Pressione a peça que pisca: ela vira uma linha.', COD.and, 'O circuito inteiro virou código!'),
      G('VERILOG (o circuito escrito com palavras)', 'O computador lê as <b>palavras</b> e monta o circuito.', 'codcirc-and'),
    ] },
    { nome: 'Faça igual', micro: 'Entra e sai', ganho: 'Você leu as entradas e a saída', telas: [
      L('Qual linha fala do LED que mostra a saída?', COD.and, 3, 'output quer dizer saída.', 'Escolha uma linha e veja qual peça brilha.', { zonas: true }),
      L('Qual linha fala do botão b?', COD.and, 2, 'input quer dizer entrada.', 'Escolha uma linha e veja qual peça brilha.', { zonas: true }),
      G('<code>input</code> (entra) e <code>output</code> (sai)', '<b>in</b> é dentro e <b>out</b> é fora, em inglês.', 'cod-and'),
    ] },
    { nome: 'Varie', micro: 'A regra e a caixa', ganho: 'Você achou a regra e a caixa', telas: [
      L('Qual linha é a regra do circuito?', COD.and, 5, 'assign liga o LED à regra.', 'Escolha uma linha e veja qual peça brilha.', { zonas: true }),
      L('Qual linha fecha a caixa do circuito?', COD.and, 6, 'end quer dizer fim, em inglês.', 'É a última coisa que se faz com uma caixa.', { zonas: true }),
      G('<code>module</code> (a caixa do circuito)', '<b>module</b> abre a caixa e <b>endmodule</b> fecha.', 'cod-and'),
    ] },
    { nome: 'Sem ajuda', micro: 'Sem cores', ganho: 'Você lê sem ajuda', telas: [
      L('Agora sem cores: ache uma entrada.', COD.or, [1, 2], 'input é entrada.', 'Procure a palavra input.'),
      L('Ache a saída.', COD.or, 3, 'output é saída.', 'Procure a palavra output.'),
    ] },
    { nome: 'Desafio', micro: 'Complete as palavras', ganho: 'Medalha do module', telas: [
      Q('O LED mostra o resultado. Que palavra falta?', comLacuna(COD.and, 3, '  ▢ led'), ['input', 'output'], 'output', 'O LED mostra para fora: output.', 'O LED manda para dentro ou mostra para fora?'),
      Q('O botão a manda um bit para o circuito. Que palavra falta?', comLacuna(COD.and, 1, '  ▢ a,'), ['output', 'module', 'input'], 'input', 'O botão entra: input.', 'O botão manda para dentro ou para fora?'),
      G('ENTRADA, REGRA E SAÍDA EM PALAVRAS', '<b>input</b> entra, <b>assign</b> é a regra, <b>output</b> sai.', 'cod-and', 'Guarde isso!'),
    ] },
  ],
};

export const MODULO_VASSIGN = {
  id: 'vassign', titulo: 'assign com & | ~ ^', historia: 'A regra em uma linha', capa: 'verilog',
  fases: [
    { nome: 'Conheça', micro: 'O E vira &', ganho: 'Você testou o assign', telas: [
      Z([['Na mensagem para o Caio: led = a E b.', 'zapTecla', 'No Verilog, o E é uma tecla: &.']]),
      T('Teste o código: acenda o LED.', COD.and, (st, led) => led === 1, '& é a porta AND: precisa dos dois botões.', { zonas: true }),
      G('<code>assign</code> (liga o LED à regra)', 'A regra vale o <b>tempo todo</b>, como um fio com uma porta.', 'codcirc-and'),
    ] },
    { nome: 'Faça igual', micro: 'Cada porta, uma tecla', ganho: 'Você escreveu AND e OR', telas: [
      G('CADA PORTA É UMA TECLA', 'São as <b>mesmas portas</b> do módulo 1.', 'simbolos'),
      Q('O LED só pode acender com os dois botões. Qual símbolo?', porta('a ▢ b'), ['|', '&'], '&', '& é a porta AND.', 'Escolha um símbolo e teste os botões.', { zonas: true }),
      Q('Agora qualquer botão acende. Qual símbolo?', porta('a ▢ b'), ['&', '^', '|'], '|', '| é a porta OR.', 'Teste: precisa acender com um e também com os dois.', { zonas: true }),
    ] },
    { nome: 'Varie', micro: 'O contrário e os diferentes', ganho: 'Você usou NOT e XOR', telas: [
      T('O ~ é o NOT (contrário). Acenda o LED.', COD.not, (st, led) => led === 1, 'Com a em 0, o contrário é 1.', { inicio: { a: 1 }, zonas: true }),
      Q('O LED só acende com botões diferentes. Qual símbolo?', porta('a ▢ b'), ['^', '&', '|'], '^', '^ é a porta XOR.', 'Teste os dois em 1: o LED tem que apagar.', { zonas: true }),
    ] },
    { nome: 'Sem ajuda', micro: 'Ler a regra', ganho: 'Você lê regras', telas: [
      E('No código, a está em 0 e b está em 1. O LED...', ['apaga', 'acende'], 1, 'Isso! | é OR: um botão basta.', 'Qual porta é o símbolo | ?', { figura: 'codsem-or', emLinha: true }),
      Q('Porta e botão do micro-ondas: só liga com os dois em 1. Qual símbolo?', porta('a ▢ b'), ['^', '|', '&'], '&', 'O mesmo AND do módulo 1!', 'Escolha um símbolo e teste os botões.'),
    ] },
    { nome: 'Desafio', micro: 'Duas regras juntas', ganho: 'Medalha do assign', telas: [
      T('Leia a regra e acenda o LED com o botão c em 0.', porta('(a & b) | c', ['a', 'b', 'c']), (st, led) => led === 1 && st.v.c === 0, 'Com c em 0, precisa de a e b.'),
      E('E com a = 0, b = 0 e c = 1 na mesma regra?', ['acende', 'apaga'], 0, 'Isso! O | c basta sozinho.', 'Leia: (a E b) OU c.', { figura: 'cod-duas', emLinha: true }),
      G('A REGRA CABE EM UMA LINHA', 'Primeiro os <b>parênteses</b>, como na conta da escola.', 'cod-duas', 'Guarde isso!'),
    ] },
  ],
};
COD.lento = conta('▢', 24);
COD.duas = porta('(a & b) | c', ['a', 'b', 'c']);

// linhas do contador: 0 module, 1 clk, 2 led, 3 ), 4 reg, 5 always, 6 cont <= cont + 1, 7 assign, 8 endmodule
const PASSOS_CONTA = ['caixa', 'clk', 'led', 'cont', 'soma', 'bit', 'fim'];
export const MODULO_VALWAYS = {
  id: 'valways', titulo: 'always e o clock', historia: 'A cada pulso do clock', capa: 'verilog',
  fases: [
    { nome: 'Conheça', micro: 'O contador vira código', ganho: 'Você escreveu um contador', telas: [
      Z([['Lembra da catraca? Passou um, soma um.', 'catracaDepois', 'Como escrever "a cada pulso" em Verilog?']]),
      N('Pressione a peça que pisca e veja a linha dela.', COD.conta, 'O contador inteiro em 9 linhas!', PASSOS_CONTA),
      G('<code>always @(posedge clk)</code> (a cada pulso)', '<b>always</b> é sempre. <b>posedge</b> é a subida do pulso.', 'codcirc-conta'),
    ] },
    { nome: 'Faça igual', micro: 'Quem soma?', ganho: 'Você achou o +1', telas: [
      T('Dê pulsos até o cont chegar em 3.', COD.conta, st => st.cont === 3, 'A cada pulso, cont ganhou mais 1.', { zonas: true }),
      L('Qual linha soma 1?', COD.conta, 6, 'cont recebe cont + 1.', 'Procure o + 1.', { zonas: true }),
      G('<code><=</code> (recebe no pulso)', 'No pulso, <b>cont</b> recebe o valor novo.', 'cod-conta'),
    ] },
    { nome: 'Varie', micro: 'Qual bit vai no LED?', ganho: 'Você escolheu o bit lento', telas: [
      Q('Escolha o bit que pisca mais devagar. Teste com pulsos.', conta('▢'), ['0', '3', '1'], '3', 'O bit 3 só muda a cada 8 pulsos.', 'Dê vários pulsos e veja qual bit muda menos.', { zonas: true }),
      E('A luz "vale 1" troca a cada pulso. Qual bit do código é ela?', ['cont[3]', 'cont[2]', 'cont[0]'], 2, 'Isso! O bit 0 é o mais rápido.', 'Conte os bits da direita: 0, 1, 2, 3.', { emLinha: true, cenario: () => ['catraca', [], 1, { q: '0001' }] }),
    ] },
    { nome: 'Sem ajuda', micro: 'O clock da placa', ganho: 'Você pensou na placa', telas: [
      E('Na placa são 27 milhões de pulsos por segundo. O LED no cont[0]...', ['pisca devagar', 'parece sempre aceso'], 1, 'Isso! É rápido demais para o olho.', 'O cont[0] muda a cada pulso.', { emLinha: true, cenario: ({ visto }) => ['ritmo', [8], 1, { placa: true, borrao: true, neutro: !visto, numero: '27', unidade: 'milhões por segundo' }] }),
      E('Quero ver o LED piscar devagar. Qual bit eu uso?', ['cont[24]', 'cont[0]', 'cont[1]'], 0, 'Isso! Quanto mais alto o bit, mais devagar.', 'Cada bit a mais divide por 2.', { figura: 'codsem-lento', emLinha: true }),
    ] },
    { nome: 'Desafio', micro: 'Quantos bits?', ganho: 'Medalha do always', telas: [
      Q('O cont precisa de 25 bits, começando no 0. O que falta?', { linhas: [['  reg [▢:0] cont;', 'r', 'os bits do cont']], fig: 'cena-piscaCaminho' }, ['25', '3', '24'], '24', 'Do 24 até o 0 são 25 bits.', 'Com 4 bits era [3:0]. E com 25?'),
      E('Sem o always e a soma, o que acontece com o cont?', ['Conta mais rápido', 'Fica parado', 'Conta para trás'], 1, 'Isso! Ninguém avisa a hora de somar.', 'Quem manda somar a cada pulso?', { figura: 'cod-conta', emLinha: true }),
      G('O CLOCK NO CÓDIGO', '<b>always</b> espera o pulso. <b><=</b> guarda o valor novo.', 'cod-conta', 'Guarde isso!'),
    ] },
  ],
};

// linhas do pisca: 0 module, 1 clk, 2 led, 3 ), 4 reg, 5 always, 6 cont <=, 7 assign, 8 endmodule
export const MODULO_VPISCA = {
  id: 'vpisca', titulo: 'Lendo o pisca-pisca', historia: 'O código que vai para a placa', capa: 'verilog',
  fases: [
    { nome: 'Conheça', micro: 'O pisca-pisca inteiro', ganho: 'Você leu o pisca-pisca', telas: [
      Z([['O pisca-pisca que você já conhece.', 'piscaCaminho', 'Clock, contador e LED. Agora, em palavras.']]),
      L('Por qual linha entra o clock da placa?', COD.pisca, 1, 'O clock de 27 MHz entra pelo clk.', 'Procure input.', { zonas: true }),
      L('Qual linha guarda o número do contador?', COD.pisca, 4, 'reg é a memória, com 25 bits.', 'reg é de registrador, do módulo 10.', { zonas: true }),
    ] },
    { nome: 'Faça igual', micro: 'O pino do clock', ganho: 'Você ligou o clock no pino', telas: [
      G('<code>IO_LOC</code> (em qual pino fica)', 'Outro arquivo diz o <b>pino</b> de cada nome.', 'cod-cst'),
      Q('Em qual pino chega o clock?', pinos('▢', 'L14'), ['A1', 'H11', 'L14'], 'H11', 'H11, como na batalha naval.', 'Linha H, coluna 11.', { zonas: true }),
    ] },
    { nome: 'Varie', micro: 'O pino do LED', ganho: 'Você ligou o LED no pino', telas: [
      Q('E em qual pino está o LED?', pinos('H11', '▢'), ['L14', 'H11', 'A1'], 'L14', 'O LED está no L14.', 'O LED está na linha L.', { zonas: true }),
      L('No pisca-pisca, qual linha conta?', COD.pisca, 6, 'cont recebe cont + 1.', 'Procure o + 1.', { zonas: true }),
    ] },
    { nome: 'Sem ajuda', micro: 'Ler e prever', ganho: 'Você previu o pisca', telas: [
      L('Sem cores: qual linha escolhe o bit do LED?', COD.pisca, 7, 'O LED segue o cont[24].', 'Procure led = cont.'),
      E('Trocando cont[24] por cont[23], o LED pisca...', ['mais devagar', 'igual', '2 vezes mais rápido'], 2, 'Isso! Um bit a menos, o dobro da velocidade.', 'Bit mais baixo é mais rápido ou mais lento?', { figura: 'codsem-pisca', emLinha: true }),
    ] },
    { nome: 'Desafio', micro: 'Pronto para a placa', ganho: 'Medalha do Verilog', telas: [
      Q('Falta uma palavra: o contador soma na subida do pulso.', pisca('▢'), ['output', 'posedge', 'led'], 'posedge', 'posedge é a subida do pulso.', 'Qual palavra fala do pulso?'),
      E('O código está pronto. O que o computador faz antes de mandar?', ['Desenha o LED', 'Apaga o código', 'Traduz para 0 e 1'], 2, 'Isso! Vira o bitstream do módulo 13.', 'A placa só entende 0 e 1.', { emLinha: true, cenario: ({ visto }) => ['caminho', [], 1, visto ? { e: 'G' } : { e: 'M', esconde: true, oculta: true }] }),
      G('VOCÊ LEU VERILOG DE VERDADE', 'Este é o código que faz o <b>LED da placa</b> piscar.', 'cena-camPronto', 'Guarde isso!'),
    ] },
  ],
};
