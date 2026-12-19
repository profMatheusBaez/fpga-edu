// Módulo 15: a CPU (4 blocos de 5 fases). Simulação no computador, no estilo do vídeo da CPU animada.
// Instruções com número direto (4 bits): LDA n, LDB n, ADD, OUT, JMP n.
const C = (titulo, nome, frase, figura) => ({ tipo: 'conceito', titulo, nome, frase, figura });
const E = (instr, ops, certa, ok, erro, extra = {}) => ({ tipo: 'escolha', instr, ops: ops.map(o => [o, 'txt']), certa, ok, erro, ...extra });
const A = (instr, certo, ok, erro, extra = {}) => ({ tipo: 'cpu', modo: 'achar', instr, certo, ok, erro, prog: ['LDA 2', 'LDB 3', 'ADD', 'OUT'], ...extra });
const P = (instr, prog, alvo, ok, erro, extra = {}) => ({ tipo: 'cpu', modo: 'pulso', instr, prog, alvo, ok, erro, ...extra });
const G = (instr, paleta, sol, alvo, ok, erro, extra = {}) => ({ tipo: 'cpu', modo: 'programa', instr, paleta, sol, alvo, ok, erro, ...extra });

const SOMA = ['LDA 2', 'LDB 3', 'ADD', 'OUT'];
export const CPUFIG = {
  mapa: { prog: SOMA, st: { a: 5, b: 3, out: 5, pc: 4, ula: [2, 3, 5] } },
  ula: { prog: SOMA, st: { a: 2, b: 3, pc: 2 }, foco: 'ula' },
  regs: { prog: SOMA, st: { a: 2, b: 3, pc: 2 }, foco: ['a', 'b'] },
  pc: { prog: SOMA, st: { a: 2, pc: 1 }, foco: ['pc', 'ram'] },
  zonas: { prog: SOMA, st: { a: 5, b: 3, out: 5, pc: 4, ula: [2, 3, 5] }, foco: ['clock', 'ram', 'out'] },
  lda: { prog: ['LDA 2'], st: { a: 2, pc: 1, ir: 'LDA 2', etapa: 'EXECUTA' }, foco: 'a' },
  ldb: { prog: ['LDA 2', 'LDB 3'], st: { a: 2, b: 3, pc: 2, ir: 'LDB 3', etapa: 'EXECUTA' }, foco: 'b' },
  add: { prog: ['LDA 2', 'LDB 3', 'ADD'], st: { a: 5, b: 3, pc: 3, ir: 'ADD', etapa: 'EXECUTA', ula: [2, 3, 5] }, foco: ['ula', 'a'] },
  out: { prog: SOMA, st: { a: 5, b: 3, out: 5, pc: 4, ir: 'OUT', etapa: 'EXECUTA', ula: [2, 3, 5] }, foco: 'out' },
  jmp: { prog: ['LDA 1', 'OUT', 'JMP 0'], st: { a: 1, out: 1, pc: 0, ir: 'JMP 0', etapa: 'EXECUTA' }, foco: 'pc' },
  busca: { prog: ['LDA 3'], st: { pc: 0, ir: 'LDA 3', etapa: 'BUSCA', fase: 1 }, foco: ['pc', 'ram', 'ctrl'] },
  conta: { prog: ['LDB 1', 'ADD', 'OUT', 'JMP 1'], st: { a: 2, b: 1, out: 2, pc: 1, ula: [1, 1, 2] }, foco: ['pc', 'ram'] },
  prever: { prog: SOMA, st: { a: 2, b: 3, pc: 2, ir: 'ADD', etapa: 'DECODIFICA', fase: 2 }, foco: 'ctrl' },
};

export const MODULO_PECAS = {
  id: 'pecas', titulo: 'As peças da CPU', historia: 'Juntando tudo', capa: 'cpu',
  fases: [
    { nome: 'Conheça', micro: 'O display', ganho: 'Você achou a saída', telas: [
      C('Uma calculadora faz contas, um passo de cada vez.', 'CPU (o cérebro que segue os passos)', 'Dentro dela há uma <b>CPU</b>, feita das peças que você já montou. O <b>CONTROLE</b> lê cada passo.', 'cpu-mapa'),
      A('Clique no OUT: o display que mostra o resultado.', 'out', 'Isso! O OUT é a SAÍDA da CPU.', 'É o display escuro, na zona verde.'),
    ] },
    { nome: 'Faça igual', micro: 'A ULA é o somador', ganho: 'Você achou a ULA', telas: [
      C('Lembra do somador?', 'ULA (o somador da CPU)', 'A <b>ULA</b> é o somador que você montou no módulo 7. Ela faz <b>A + B</b>.', 'cpu-ula'),
      A('Clique na ULA.', 'ula', 'Isso! A ULA faz a conta.', 'Procure A + B.'),
    ] },
    { nome: 'Varie', micro: 'A e B guardam', ganho: 'Você achou A e B', telas: [
      C('E onde ficam os números?', 'A e B (registradores: guardam um número)', '<b>A</b> e <b>B</b> são registradores, como no módulo 10. Cada um guarda um número.', 'cpu-regs'),
      A('Clique no A.', 'a', 'Isso! O A guarda um número.', 'Procure a caixa "A = 0".'),
      A('Agora clique no B.', 'b', 'Isso! O B guarda o outro número.', 'Procure a caixa "B = 0".'),
    ] },
    { nome: 'Sem ajuda', micro: 'PC e RAM', ganho: 'Você achou PC e RAM', telas: [
      C('Quem diz qual é o próximo passo?', 'PC (contador de programa: não é o computador!)', 'O <b>PC</b> conta as linhas, como o contador do módulo 11. Ele aponta qual linha da <b>RAM</b> (memória) roda agora.', 'cpu-pc'),
      A('Sem os nomes: clique no PC.', 'pc', 'Isso! O PC diz em qual linha estamos.', 'Ele mostra linha 0, linha 1…', { semNomes: true }),
      A('Clique no CLOCK: ele dá os pulsos.', 'clock', 'Isso! Cada pulso faz a CPU dar um passo.', 'É a caixa com a onda.', { semNomes: true }),
      A('Sem os nomes: clique na RAM, onde fica o programa.', 'ram', 'Isso! A RAM guarda as linhas do programa.', 'É a caixa com a lista de linhas.', { semNomes: true }),
    ] },
    { nome: 'Desafio', micro: 'Quem faz o quê', ganho: 'Medalha das peças', telas: [
      E('Qual peça faz a conta?', ['ULA', 'OUT', 'RAM'], 0, 'Isso! A ULA soma.', 'É a peça que veio do somador.', { figura: 'cpu-mapa' }),
      E('Qual peça veio do contador?', ['PC', 'A', 'OUT'], 0, 'Isso! O PC conta as linhas.', 'Contador conta: 0, 1, 2…', { figura: 'cpu-mapa' }),
      C('Guarde isso!', 'A CPU TAMBÉM TEM ENTRADA, REGRA E SAÍDA', '<b>ENTRADA:</b> clock e programa. <b>REGRA:</b> PC, controle, A, B e ULA. <b>SAÍDA:</b> o display.', 'cpu-zonas'),
    ] },
  ],
};

export const MODULO_INSTR = {
  id: 'instr', titulo: 'Instruções LDA, LDB, ADD, OUT, JMP', historia: 'As palavras da CPU', capa: 'cpu',
  fases: [
    { nome: 'Conheça', micro: 'LDA', ganho: 'Você rodou o LDA', telas: [
      C('A CPU entende poucas palavras.', 'LDA (põe um número no A)', '<b>LDA 2</b> quer dizer: coloque <b>2</b> no A. Cada linha leva 3 pulsos.', 'cpu-lda'),
      P('Dê pulsos até o A mostrar 2.', ['LDA 2'], st => st.a === 2, 'Isso! LDA 2 colocou 2 no A.', 'Continue: o A muda no 3º pulso.'),
    ] },
    { nome: 'Faça igual', micro: 'LDB', ganho: 'Você rodou o LDB', telas: [
      C('O irmão do LDA.', 'LDB (põe um número no B)', '<b>LDB 3</b> quer dizer: coloque <b>3</b> no B.', 'cpu-ldb'),
      P('Dê pulsos até o B mostrar 3.', ['LDA 2', 'LDB 3'], st => st.b === 3, 'Isso! Primeiro o A, depois o B.', 'Continue dando PULSOS.'),
    ] },
    { nome: 'Varie', micro: 'ADD', ganho: 'Você somou', telas: [
      C('Agora a conta.', 'ADD (somar)', '<b>ADD</b> manda a ULA somar: o A recebe <b>A + B</b>.', 'cpu-add'),
      P('Dê pulsos até o A mostrar 5.', ['LDA 2', 'LDB 3', 'ADD'], st => st.a === 5, 'Isso! 2 + 3 = 5 foi para o A.', 'Continue até o ADD executar.'),
    ] },
    { nome: 'Sem ajuda', micro: 'OUT', ganho: 'Você mostrou o resultado', telas: [
      C('E para ver o resultado?', 'OUT (mostrar)', '<b>OUT</b> copia o A para o display.', 'cpu-out'),
      P('Rode o programa até o display mostrar o resultado.', ['LDA 1', 'LDB 3', 'ADD', 'OUT'], st => st.out === 4, 'Isso! 1 + 3 = 4 no display.', 'Continue até o OUT executar.'),
    ] },
    { nome: 'Desafio', micro: 'JMP', ganho: 'Medalha das instruções', telas: [
      C('A última palavra.', 'JMP (pular)', '<b>JMP 0</b> quer dizer: pule para a <b>linha 0</b>. O programa recomeça!', 'cpu-jmp'),
      E('Depois de JMP 0, qual linha roda?', ['A linha 0', 'A próxima linha'], 0, 'Isso! O PC vai para 0.', 'JMP muda o PC.', { figura: 'cpu-jmp' }),
      P('Dê pulsos até o PC pular de volta para a linha 0.', ['LDA 1', 'OUT', 'JMP 0'], st => st.saltos >= 1, 'Isso! O programa recomeçou: é um laço (loop), como no Arduino.', 'Continue até o JMP executar.'),
    ] },
  ],
};

export const MODULO_CICLO = {
  id: 'ciclo', titulo: 'Busca, decodifica, executa', historia: 'Os 3 passos de cada linha', capa: 'cpu',
  fases: [
    { nome: 'Conheça', micro: 'BUSCA', ganho: 'Você viu a busca', telas: [
      C('Cada linha leva 3 pulsos.', 'BUSCA → DECODIFICA → EXECUTA', '<b>BUSCA:</b> pega a linha. <b>DECODIFICA:</b> entende a palavra. <b>EXECUTA:</b> faz.', 'cpu-busca'),
      P('Dê 1 pulso e veja a BUSCA: a linha vai da RAM para o controle.', ['LDA 3'], st => st.passos === 1, 'Isso! O controle pegou a linha LDA 3.', 'Dê um PULSO.'),
    ] },
    { nome: 'Faça igual', micro: 'DECODIFICA e EXECUTA', ganho: 'Você viu os 3 passos', telas: [
      P('Dê pulsos até a etapa EXECUTA acender.', ['LDA 3'], st => st.etapa === 'EXECUTA', 'Isso! 3 pulsos: BUSCA, DECODIFICA, EXECUTA.', 'Olhe as 3 etiquetas no controle.'),
      E('Na BUSCA, a linha do programa vai da RAM para…', ['o controle', 'o display'], 0, 'Isso! O controle lê a linha.', 'Quem lê a instrução?', { figura: 'cpu-busca' }),
    ] },
    { nome: 'Varie', micro: 'Contar os pulsos', ganho: 'Você contou os pulsos', telas: [
      E('Quantos pulsos para rodar LDA 2 e LDB 3?', ['6', '2', '3'], 0, 'Isso! 2 linhas × 3 pulsos = 6.', 'Cada linha leva 3 pulsos.'),
      P('Confira: dê os pulsos até o B mostrar 3.', ['LDA 2', 'LDB 3'], st => st.b === 3, 'Isso! 6 pulsos: 3 para cada linha.', 'Continue dando PULSOS.'),
    ] },
    { nome: 'Sem ajuda', micro: 'Prever', ganho: 'Você previu a CPU', telas: [
      E('Próximo pulso: EXECUTA o ADD. Com A = 2 e B = 3, o A fica com…', ['5', '2', '3'], 0, 'Isso! EXECUTA: A recebe 2 + 3.', 'ADD: A recebe A + B.', { figura: 'cpu-prever' }),
      E('Depois de cada linha, o PC…', ['soma 1: vai para a próxima linha', 'volta para 0'], 0, 'Isso! A não ser que seja um JMP.', 'O PC é um contador.'),
    ] },
    { nome: 'Desafio', micro: 'O programa inteiro', ganho: 'Medalha do ciclo', telas: [
      P('Rode o programa inteiro até o display mostrar o resultado.', ['LDA 4', 'LDB 4', 'ADD', 'OUT'], st => st.out === 8, 'Isso! 4 + 4 = 8, em 12 pulsos.', 'Continue até o OUT.'),
      C('Guarde isso!', 'O CICLO DA CPU', 'A cada linha: <b>BUSCA</b>, <b>DECODIFICA</b>, <b>EXECUTA</b>. Depois o PC vai para a próxima.', 'cpu-busca'),
    ] },
  ],
};

export const MODULO_PROGR = {
  id: 'progr', titulo: 'Escrever um programa', historia: 'Você é o programador', capa: 'cpu',
  fases: [
    { nome: 'Conheça', micro: 'Montar e rodar', ganho: 'Seu primeiro programa', telas: [
      C('Agora você escreve o programa.', 'PROGRAMA (a lista de linhas)', 'Clique nas palavras para colocar as linhas na RAM. Depois dê <b>PULSOS</b>.', 'cpu-mapa'),
      G('Monte: LDA 2, LDB 3, ADD, OUT. Depois dê pulsos.', ['LDA 2', 'LDB 3', 'ADD', 'OUT'], [0, 1, 2, 3], st => st.out === 5, 'Isso! Seu programa mostrou 5.', 'Confira a ordem: LDA 2, LDB 3, ADD, OUT. Aperte ZERAR e conserte as linhas.', { guiar: true }),
    ] },
    { nome: 'Faça igual', micro: 'Mostrar 4', ganho: 'Você fez 4', telas: [
      G('Faça o display mostrar 4.', ['LDA 1', 'LDA 2', 'LDB 2', 'ADD', 'OUT'], [1, 2, 3, 4], st => st.out === 4, 'Isso! 2 + 2 = 4.', 'Qual número no A e no B soma 4? Não esqueça ADD e OUT.'),
    ] },
    { nome: 'Varie', micro: 'Mostrar 7', ganho: 'Você fez 7', telas: [
      G('Faça o display mostrar 7.', ['LDA 3', 'LDA 5', 'LDB 2', 'LDB 4', 'ADD', 'OUT'], [0, 3, 4, 5], st => st.out === 7, 'Isso! Deu 7.', '3 + 4 ou 5 + 2. Depois ADD e OUT.'),
    ] },
    { nome: 'Sem ajuda', micro: 'Mostrar 6', ganho: 'Você fez 6', telas: [
      G('Sem ajuda: faça o display mostrar 6.', ['LDA 2', 'LDA 4', 'LDB 2', 'LDB 3', 'ADD', 'OUT'], [1, 2, 4, 5], st => st.out === 6, 'Isso! Deu 6.', 'Qual par soma 6?'),
    ] },
    { nome: 'Desafio', micro: 'Um programa que conta', ganho: 'Medalha da CPU', telas: [
      C('Antes de montar: o plano.', 'PLANO DO CONTADOR', 'O A começa em <b>0</b>. A cada volta: <b>ADD</b> faz A + 1, <b>OUT</b> mostra, <b>JMP 1</b> volta para o ADD.', 'cpu-conta'),
      G('Desafio: faça o display contar 1, 2, 3.', ['LDB 1', 'ADD', 'OUT', 'JMP 1'], [0, 1, 2, 3], st => st.outs.join() === '1,2,3', 'Isso! LDB 1, ADD, OUT, JMP 1: um contador feito com a CPU!', 'Siga o plano: B = 1 uma vez; depois ADD, OUT e volte para o ADD.', { falha: st => !'1,2,3'.startsWith(st.outs.join()) || st.saltos >= 4 }),
      C('Você montou um processador!', 'DAS PORTAS ATÉ A CPU', 'Portas → somador → registradores → contador → CPU. Tudo o que você aprendeu está aqui dentro.', 'cpu-mapa'),
    ] },
  ],
};
