// Módulo 15: a CPU (4 blocos de 5 fases). Bia marca os pontos da gincana seguindo uma lista; a CPU faz igual com o programa.
// Instruções com número direto (4 bits): LDA n, LDB n, ADD, OUT, JMP n. Cada linha leva 3 pulsos.
const C = (nome, frase, figura, titulo) => ({ tipo: 'conceito', ...(titulo ? { titulo } : {}), nome, frase, figura });
const Z = camadas => ({ tipo: 'zoom', camadas: camadas.map(([titulo, cena, legenda]) => ({ titulo, cena, legenda })) });
const E = (instr, ops, certa, ok, erro, extra = {}) => ({ tipo: 'escolha', emLinha: true, instr, ops: ops.map(o => [o, 'txt']), certa, ok, erro, ...extra });
const A = (instr, certo, ok, erro, extra = {}) => ({ tipo: 'cpu', modo: 'achar', instr, certo, ok, erro, prog: SOMA, ...extra });
const P = (instr, prog, alvo, ok, erro, extra = {}) => ({ tipo: 'cpu', modo: 'pulso', instr, prog, alvo, ok, erro, ...extra });
const G = (instr, paleta, sol, alvo, ok, erro, extra = {}) => ({ tipo: 'cpu', modo: 'programa', instr, paleta, sol, alvo, ok, erro, ...extra });
const gin = op => () => ['gincana', [], 1, op];
const SOMA = ['LDA 2', 'LDB 3', 'ADD', 'OUT'];

export const CPUFIG = {
  mapa: { prog: SOMA, st: { a: 5, b: 3, out: 5, pc: 4, ula: [2, 3, 5] } },
  ula: { prog: SOMA, st: { a: 2, b: 3, pc: 2 }, foco: ['a', 'b', 'ula'] },
  regs: { prog: SOMA, st: { a: 2, b: 3, pc: 2 }, foco: ['a', 'b'] },
  pc: { prog: SOMA, st: { a: 2, pc: 1 }, foco: ['pc', 'ram'] },
  lda: { prog: ['LDA 2'], st: { a: 2, pc: 1, ir: 'LDA 2', etapa: 'EXECUTA' }, foco: ['ctrl', 'a'] },
  ldb: { prog: ['LDA 2', 'LDB 3'], st: { a: 2, b: 3, pc: 2, ir: 'LDB 3', etapa: 'EXECUTA' }, foco: ['ctrl', 'b'] },
  add: { prog: ['LDA 2', 'LDB 3', 'ADD'], st: { a: 5, b: 3, pc: 3, ir: 'ADD', etapa: 'EXECUTA', ula: [2, 3, 5] }, foco: ['a', 'b', 'ula'] },
  out: { prog: SOMA, st: { a: 5, b: 3, out: 5, pc: 4, ir: 'OUT', etapa: 'EXECUTA', ula: [2, 3, 5] }, foco: ['a', 'out'] },
  jmp: { prog: ['LDA 1', 'OUT', 'JMP 0'], st: { a: 1, out: 1, pc: 0, ir: 'JMP 0', etapa: 'EXECUTA' }, foco: ['ctrl', 'pc'] },
  busca: { prog: ['LDA 3'], st: { pc: 0, ir: 'LDA 3', etapa: 'BUSCA', fase: 1 }, foco: ['pc', 'ram', 'ctrl'] },
  prever: { prog: SOMA, st: { a: 2, b: 3, pc: 2, ir: 'ADD', etapa: 'DECODIFICA', fase: 2 }, foco: ['ctrl', 'a', 'b', 'ula'] },
};


export const MODULO_PECAS = {
  id: 'pecas', titulo: 'As peças da CPU', historia: 'Juntando tudo', capa: 'cpu',
  fases: [
    { nome: 'Conheça', micro: 'Seguir uma lista', ganho: 'Você conheceu a CPU', telas: [
      Z([['Bia marca os pontos da gincana.', 'gin0', 'A lista manda: anote 2 no bilhete A.'], ['Apito! Próxima linha.', 'gin1', 'Anote 3 no bilhete B.'], ['Mais um apito.', 'gin2', 'A calculadora soma. O A recebe 5.'], ['Última linha.', 'gin3', 'O placar mostra 5. A lista acabou!']]),
      A('A CPU também tem um placar. Onde está o display?', 'out', 'O OUT mostra o resultado.', 'É a caixa escura, na SAÍDA.'),
      C('CPU (segue uma lista, linha por linha)', 'Cada peça faz <b>um trabalho</b>, como na mesa da Bia.', 'cpu-mapa'),
    ] },
    { nome: 'Faça igual', micro: 'Quem soma?', ganho: 'Você achou a ULA', telas: [
      A('Bia usa a calculadora. Qual peça da CPU soma?', 'ula', 'A ULA soma, como a calculadora.', 'Procure A + B.'),
      C('ULA (a peça que soma)', 'É o <b>somador</b> que você montou no módulo 7.', 'cpu-ula'),
      E('O bilhete A tem 1 e o B tem 3. A calculadora mostra...', ['3', '4', '13'], 1, '1 + 3 = 4.', 'Some os dois bilhetes.', { cenario: ({ visto }) => ['gincana', [], 1, { a: 1, b: 3, calc: [1, 3], esc: !visto, foco: ['calc'], l: 2, lin: ['anote 1 no A', 'anote 3 no B', 'some no A', 'mostre o A'] }] }),
    ] },
    { nome: 'Varie', micro: 'Quem guarda?', ganho: 'Você achou A e B', telas: [
      A('Qual peça guarda o número A?', 'a', 'O A guarda um número, como o bilhete A.', 'Procure A = 0.'),
      A('E qual guarda o número B?', 'b', 'O B guarda o outro número.', 'Procure B = 0.'),
      C('A e B (registradores)', 'Guardam um número cada, como no <b>módulo 10</b>.', 'cpu-regs'),
    ] },
    { nome: 'Sem ajuda', micro: 'A lista e a linha', ganho: 'Você achou RAM e PC', telas: [
      A('Bia tem uma lista. Onde fica a lista da CPU?', 'ram', 'A RAM é a memória que guarda o programa.', 'Procure a caixa com várias linhas.'),
      A('Bia aponta a linha com o dedo. Qual peça diz a linha?', 'pc', 'O PC conta as linhas: 0, 1, 2...', 'Procure "linha 0".'),
      C('PC (contador de programa)', 'É o <b>contador</b> do módulo 11. Aqui, PC não é computador!', 'cpu-pc'),
    ] },
    { nome: 'Desafio', micro: 'Sem os nomes', ganho: 'Medalha das peças', telas: [
      A('Sem os nomes: o apito da CPU. Qual peça dá os pulsos?', 'clock', 'O CLOCK dá os pulsos.', 'Procure a onda que sobe e desce.', { semNomes: true }),
      A('Sem os nomes: qual peça lê a linha e manda fazer?', 'ctrl', 'O CONTROLE faz o papel da Bia.', 'Ela fica no meio e tem 3 etapas.', { semNomes: true }),
      C('A CPU TEM ENTRADA, REGRA E SAÍDA', '<b>Entram</b> pulsos e programa. <b>Sai</b> o resultado no display.', 'cpu-mapa', 'Guarde isso!'),
    ] },
  ],
};

export const MODULO_INSTR = {
  id: 'instr', titulo: 'Instruções LDA, LDB, ADD, OUT, JMP', historia: 'As palavras da CPU', capa: 'cpu',
  fases: [
    { nome: 'Conheça', micro: 'Anote no A', ganho: 'Você rodou o LDA', telas: [
      Z([['Na lista da Bia: anote 2 no A.', 'gin0', 'Na CPU, a mesma linha se escreve LDA 2.']]),
      P('Dê pulsos até o A mostrar 2.', ['LDA 2'], st => st.a === 2, 'LDA 2 pôs o 2 no A.', 'O A muda no terceiro pulso.', { mao: true }),
      C('<code>LDA 2</code> (ponha 2 no A)', '<b>LD</b> vem de load, que é carregar em inglês.', 'cpu-lda'),
    ] },
    { nome: 'Faça igual', micro: 'Anote no B', ganho: 'Você rodou o LDB', telas: [
      P('Agora a linha 1: dê pulsos até o B mostrar 3.', ['LDA 2', 'LDB 3'], st => st.b === 3, 'LDB 3 pôs o 3 no B.', 'Continue dando pulsos.', { ini: { a: 2, pc: 1 } }),
      E('Bia anotou 4 no bilhete B. Qual linha faz isso na CPU?', ['LDA 4', 'LDB 4', 'LDB 3'], 1, 'LDB põe no B. O número é 4.', 'Olhe o nome do bilhete e o número.', { cenario: gin({ a: 2, b: 4, foco: ['b'], l: 1, lin: ['anote 2 no A', 'anote 4 no B', 'some no A', 'mostre o A'] }) }),
      C('<code>LDB 3</code> (ponha 3 no B)', 'A <b>última letra</b> diz onde guardar: A ou B.', 'cpu-ldb'),
    ] },
    { nome: 'Varie', micro: 'Some', ganho: 'Você somou', telas: [
      P('Linha 2: dê pulsos até o A mostrar a soma.', ['LDA 2', 'LDB 3', 'ADD'], st => st.a === 5, '2 + 3 = 5 foi para o A.', 'Continue até o ADD executar.', { ini: { a: 2, b: 3, pc: 2 } }),
      E('A = 1 e B = 3. Depois do ADD, o A fica com...', ['1', '3', '4'], 2, 'O A recebe 1 + 3.', 'ADD: o A recebe A + B.', { figura: 'cpu-somar13' }),
      C('<code>ADD</code> (some)', 'A ULA soma, e o <b>A</b> recebe o resultado.', 'cpu-add'),
    ] },
    { nome: 'Sem ajuda', micro: 'Mostre', ganho: 'Você mostrou o resultado', telas: [
      P('Rode as 4 linhas até o display mostrar a soma.', ['LDA 1', 'LDB 3', 'ADD', 'OUT'], st => st.out === 4, '1 + 3 = 4 no display.', 'Continue até o OUT executar.'),
      C('<code>OUT</code> (mostre)', 'O display copia o número do <b>A</b>.', 'cpu-out'),
    ] },
    { nome: 'Desafio', micro: 'Volte', ganho: 'Medalha das instruções', telas: [
      Z([['E se a lista mandar voltar?', 'ginVolta', 'Na CPU, voltar à linha 0 se escreve JMP 0.']]),
      P('Dê pulsos até o PC voltar para a linha 0.', ['ADD', 'OUT', 'JMP 0'], st => st.saltos >= 1, 'O programa recomeçou! É um loop, como no Arduino.', 'Continue até o JMP executar.', { ini: { a: 1, b: 1 } }),
      C('<code>JMP 0</code> (pule para a linha 0)', '<b>JMP</b> vem de jump, que é pular em inglês.', 'cpu-jmp', 'Guarde isso!'),
    ] },
  ],
};

export const MODULO_CICLO = {
  id: 'ciclo', titulo: 'Busca, decodifica, executa', historia: 'Os 3 passos de cada linha', capa: 'cpu',
  fases: [
    { nome: 'Conheça', micro: 'Pega, entende, faz', ganho: 'Você viu os 3 passos', telas: [
      Z([['Olhe devagar. Primeiro, Bia pega a linha.', 'ginPega', 'Só olhou. Ainda não fez nada.'], ['Depois, ela entende.', 'ginEntende', 'Já sabe o que fazer.'], ['Por fim, ela faz.', 'ginFaz', 'O 3 foi para o bilhete B.']]),
      P('Dê 3 pulsos e veja os 3 passos da CPU.', ['LDA 3'], st => st.a === 3, 'Pegou, entendeu e fez!', 'Continue: são 3 pulsos.', { mao: true }),
      C('BUSCA, DECODIFICA, EXECUTA', '<b>Busca</b> é pegar. <b>Decodifica</b> é entender. <b>Executa</b> é fazer.', 'cpu-busca'),
    ] },
    { nome: 'Faça igual', micro: 'Qual passo é este?', ganho: 'Você reconheceu os passos', telas: [
      E('Bia está com o dedo na linha e ainda não anotou. É igual a...', ['EXECUTA', 'BUSCA'], 1, 'Ela só pegou a linha.', 'O bilhete B ainda está vazio.', { cenario: gin({ l: 1, a: 2, foco: ['lista'] }) }),
      E('Na BUSCA, a linha sai da RAM e vai para...', ['o CONTROLE', 'o display', 'o B'], 0, 'O CONTROLE lê a linha.', 'Quem faz o papel da Bia?', { figura: 'cpu-inicio' }),
    ] },
    { nome: 'Varie', micro: 'Contar os pulsos', ganho: 'Você contou os pulsos', telas: [
      E('Cada linha leva 3 pulsos. E estas 2 linhas?', ['2', '3', '6'], 2, '2 linhas de 3 pulsos dão 6.', 'Conte 3 para cada linha.', { figura: 'cpu-duas' }),
      P('Confira: dê pulsos até o B mostrar 3.', ['LDA 2', 'LDB 3'], st => st.b === 3, '6 pulsos: 3 para cada linha.', 'Continue dando pulsos.'),
    ] },
    { nome: 'Sem ajuda', micro: 'Prever', ganho: 'Você previu a CPU', telas: [
      E('O próximo pulso EXECUTA o ADD. O A fica com...', ['3', '5', '2'], 1, 'O A recebe 2 + 3.', 'ADD: o A recebe A + B.', { figura: 'cpu-prever' }),
      E('Quando a linha 1 terminar, o PC mostra...', ['linha 2', 'linha 0', 'linha 1'], 0, 'O PC conta mais 1.', 'O PC é um contador.', { figura: 'cpu-fim1' }),
    ] },
    { nome: 'Desafio', micro: 'O programa inteiro', ganho: 'Medalha do ciclo', telas: [
      P('Rode tudo até o display mostrar o resultado.', ['LDA 4', 'LDB 4', 'ADD', 'OUT'], st => st.out === 8, '4 + 4 = 8, em 12 pulsos.', 'Continue até o OUT executar.'),
      C('O CICLO DA CPU', 'Busca, decodifica, executa. Depois, a <b>próxima linha</b>.', 'cpu-proxima', 'Guarde isso!'),
    ] },
  ],
};

export const MODULO_PROGR = {
  id: 'progr', titulo: 'Escrever um programa', historia: 'Você é o programador', capa: 'cpu',
  fases: [
    { nome: 'Conheça', micro: 'A lista é sua', ganho: 'Seu primeiro programa', telas: [
      Z([['Agora quem escreve a lista é você.', 'ginVazia', 'Bia faz só o que a lista manda.']]),
      G('Monte na ordem que brilha. Depois, dê pulsos.', ['LDA 2', 'LDB 3', 'ADD', 'OUT'], [0, 1, 2, 3], st => st.out === 5, 'Seu programa mostrou 5!', 'A ordem é LDA 2, LDB 3, ADD, OUT.', { guiar: true }),
      C('PROGRAMA (a lista de linhas)', 'A CPU faz <b>só</b> o que está escrito, na ordem.', 'cpu-mapa'),
    ] },
    { nome: 'Faça igual', micro: 'Mostrar 4', ganho: 'Você fez 4', telas: [
      G('Faça o display mostrar 4.', ['LDB 2', 'LDA 2', 'LDA 1', 'ADD', 'OUT'], [1, 0, 3, 4], st => st.out === 4, '2 + 2 = 4.', 'Quais números somam 4? Termine com ADD e OUT.'),
    ] },
    { nome: 'Varie', micro: 'Mostrar 7', ganho: 'Você fez 7', telas: [
      G('Agora faça o display mostrar 7.', ['LDA 3', 'LDA 5', 'LDB 2', 'LDB 4', 'ADD', 'OUT'], [0, 3, 4, 5], st => st.out === 7, 'Deu 7. Há dois jeitos de fazer!', 'Quais números somam 7? Termine com ADD e OUT.'),
    ] },
    { nome: 'Sem ajuda', micro: 'Mostrar 6', ganho: 'Você fez 6', telas: [
      G('Agora o display tem que mostrar 6.', ['OUT', 'LDB 3', 'LDA 4', 'ADD', 'LDB 2', 'LDA 2'], [2, 4, 3, 0], st => st.out === 6, 'Deu 6.', 'Quais números somam 6?'),
    ] },
    { nome: 'Desafio', micro: 'Um programa que conta', ganho: 'Medalha da CPU', telas: [
      E('Para somar 1 a cada volta, o JMP volta para qual linha?', ['linha 2', 'linha 1', 'linha 3'], 1, 'A linha 1 é o ADD: soma 1 de novo.', 'Em qual linha está o ADD?', { figura: 'cpu-plano' }),
      G('Faça o display contar 1, 2, 3.', ['OUT', 'JMP 1', 'LDB 1', 'ADD'], [2, 3, 0, 1], st => st.outs.join() === '1,2,3', 'Você programou um contador!', 'Ponha 1 no B. Depois some, mostre e volte para o ADD.', { falha: st => !'1,2,3'.startsWith(st.outs.join()) || st.saltos >= 4 }),
      C('DAS PORTAS ATÉ A CPU', 'Tudo o que você montou está <b>aqui dentro</b>.', 'cena-jornada', 'Você chegou ao fim da trilha!'),
    ] },
  ],
};
CPUFIG.somar13 = { prog: ['LDA 1', 'LDB 3', 'ADD'], st: { a: 1, b: 3, pc: 2 }, foco: ['a', 'b', 'ula'] };
CPUFIG.inicio = { prog: SOMA, st: {} };
CPUFIG.proxima = { prog: SOMA, st: { a: 2, pc: 1, ir: 'LDA 2', etapa: 'EXECUTA' }, foco: ['pc', 'ram', 'ctrl'] };
CPUFIG.duas = { prog: ['LDA 2', 'LDB 3'], st: {}, foco: 'ram' };
CPUFIG.fim1 = { prog: SOMA, st: { a: 2, b: 3, pc: 1, ir: 'LDB 3', etapa: 'DECODIFICA', fase: 2 }, foco: ['pc', 'ram'] };
CPUFIG.plano = { prog: ['LDB 1', 'ADD', 'OUT', 'JMP ?'], st: { b: 1, pc: 0 }, foco: 'ram' };
