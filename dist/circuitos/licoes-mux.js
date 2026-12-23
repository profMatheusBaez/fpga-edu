// Módulo 8: escolher e decodificar (4 blocos de 5 fases).
const E = (instr, ops, certa, ok, erro, extra = {}) => ({ tipo: 'escolha', instr, ops: ops.map(o => (Array.isArray(o) ? o : [o, 'txt'])), certa, ok, erro, ...extra });
const S = (instr, d, extra = {}) => ({ tipo: 'seg', instr, d, ok: `Isso! Esse é o ${d}.`, erro: 'Compare com o número de verdade. Faltou ou sobrou algum risquinho.', ...extra });

// peças
const ch = (id, v, y, rotulo, s = 1, x = 150) => ({ id, tipo: 'chave', x, y, v, rotulo, s });
const L = (id, y, rotulo, s) => ({ id, tipo: 'luz', x: s ? 725 : 760, y, rotulo, ...(s ? { s } : {}) });
const bloco = (bloco, extra = {}) => ({ id: 'm', tipo: 'bloco', bloco, x: 470, y: 190, ...extra });
// MUX: canal 0, canal 1 e a chave que escolhe
const muxC = (e0, e1, esc, rot = ['videogame', 'antena', 'tela']) => ({ nos: [ch('e0', e0, 84, rot[0], 0.72, 166), ch('e1', e1, 194, rot[1], 0.72, 166), ch('esc', esc, 304, 'controle', 0.72, 166), bloco('mux'), L('l', 190, rot[2])], fios: [['e0', 'm', 0], ['e1', 'm', 1], ['esc', 'm', 2], ['m', 'l']] });
// decodificador: 2 bits viram 4 luzes
const decC = (a = 0, b = 0, rot = ['andar']) => ({ nos: [ch('a', a, 110, 'A (vale 2)'), ch('b', b, 270, 'B (vale 1)'), bloco('dec'), ...[0, 1, 2, 3].map(k => ({ id: 'l' + k, tipo: 'luz', x: 700, y: [96, 159, 221, 284][k], rotulo: `${rot[0]} ${k}`, s: 0.55 }))], fios: [['a', 'm', 0], ['b', 'm', 1], ...[0, 1, 2, 3].map(k => [`m:${k}`, 'l' + k])] });
// display com 4 chaves (8, 4, 2, 1)
const dispC = (bits = '0000') => ({ nos: [...[0, 1, 2, 3].map(k => ch('b' + k, Number(bits[k]), 76 + k * 76, ['8', '4', '2', '1'][k], 0.62)), { id: 'd', tipo: 'display', x: 720, y: 180, caixa: true }], fios: [0, 1, 2, 3].map(k => ['b' + k, 'd', k]) });
// codificador: 4 teclas viram 2 bits
const codC = () => ({ nos: [...[0, 1, 2, 3].map(k => ch('t' + k, 0, 76 + k * 76, 'tecla ' + k, 0.62)), bloco('cod', { w: 190 }), L('c2', 128, 'vale 2', 0.6), L('c1', 252, 'vale 1', 0.6)], fios: [...[0, 1, 2, 3].map(k => ['t' + k, 'm', k]), ['m:0', 'c2'], ['m:1', 'c1']], exclusivas: true });
// comparador de 1 bit
const compC = (a = 0, b = 0) => ({ nos: [ch('a', a, 110, 'A: pedido'), ch('b', b, 270, 'B: está no'), bloco('comp'), L('g', 110, 'sobe', 0.6), L('q', 190, 'para', 0.6), L('p', 270, 'desce', 0.6)], fios: [['a', 'm', 0], ['b', 'm', 1], ['m:0', 'g'], ['m:1', 'q'], ['m:2', 'p']] });
const so = (e, id) => ['l0', 'l1', 'l2', 'l3'].every(k => e.val[k] === (k === id ? 1 : 0));

// ---------- cenas: a TV da sala (bloco 1), o elevador (blocos 2 e 4) e o micro-ondas (bloco 3) ----------
const mux = e => (e[2] ? e[1] : e[0]);
const tv = (instr, extra) => ({ tipo: 'viva', cena: 'tv', n: 3, f: mux, rot: ['jogo', 'antena', 'controle', 'tela'], regra: 'quem passa?', resp: ['Sem imagem', 'Com imagem'], ondeClicar: 'nos aparelhos e no controle', instr, ...extra });
const naTv = ({ val }) => ['tv', [val.e0, val.e1, val.esc], 1, {}];
const perguntaTv = (...ents) => ({ visto }) => ['tv', ents, visto ? 1 : null, {}];
const andares = (instr, k, extra = {}) => ({ tipo: 'viva', cena: 'elevador', n: 2, f: e => (e[0] * 2 + e[1] === k ? 1 : 0), rot: ['vale 2', 'vale 1', `luz ${k}`], regra: 'qual luz?', modo: 'mexer', alvo: (e, s) => s === 1, ondeClicar: 'nos bits', instr, ...extra });
const noElevador = ({ val }) => ['elevador', [val.a, val.b], 1, {}];
const teclas = ({ e }) => { const k = e.circ.nos.findIndex(n => n.id[0] === 't' && n.v); return ['elevador', [], 1, { painel: 'teclas', tecla: k < 0 ? null : k, andar: k < 0 ? 0 : k }]; };
const sobeDesce = ({ val }) => ['elevador', [], 1, { painel: 'pedido', pedido: val.a, andar: val.b, andares: 2, parado: true }];
const comMicro = ({ e, digito }) => ['micro', [], 1, { digito: digito(e.seg) }];
const microNum = ({ val, numero }) => ['micro', [], 1, { digito: numero(val.d), ligado: val.d > 0 }];

export const MODULO_MUX = {
  id: 'mux', titulo: 'Multiplexador', historia: 'O controle da TV', capa: 'mux',
  fases: [
    { nome: 'Conheça', micro: 'Quem aparece na TV?', ganho: 'Você usou um MUX', telas: [
      { tipo: 'zoom', camadas: [
        { titulo: 'Dois aparelhos, uma TV só.', cena: 'tvJogo', legenda: 'Controle em 0: aparece o videogame.' },
        { titulo: 'Os dois continuam ligados.', cena: 'tvAntena', legenda: 'Controle em 1: aparece a antena. O videogame espera.' },
      ] },
      tv('Troque o que aparece na tela: clique no controle.', { modo: 'mexer', inicio: [1, 1, 0], alvo: e => e[0] && e[1] && e[2] === 1, mao: true, ok: 'Os dois ligados, mas só a antena passa.' }),
      { tipo: 'toque', instr: 'No circuito é igual: volte para o videogame.', circ: muxC(1, 1, 1), mao: 'esc', alvo: e => e.val.esc === 0, cenario: naTv, ok: 'Controle em 0: passa a entrada 0.' },
      { tipo: 'conceito', nome: 'MULTIPLEXADOR (MUX: escolhe quem passa)', frase: 'Várias entradas chegam. O <b>controle</b> deixa passar só uma.', figura: muxC(1, 1, 0) },
    ] },
    { nome: 'Faça igual', micro: 'O controle manda', ganho: 'Você sabe quem passa', telas: [
      E('O controle está em 0. Quem aparece?', ['O videogame', 'A antena'], 0, 'Isso! 0 escolhe a entrada 0.', 'O número do controle é o número da entrada.', { emLinha: true, cenario: perguntaTv(1, 1, 0) }),
      { tipo: 'toque', instr: 'O videogame desligou. Faça a TV ter imagem.', circ: muxC(0, 1, 0), alvo: e => e.val.l === 1, cenario: naTv, ok: 'A antena estava ligada: era só escolher.' },
      E('O que acontece com quem não foi escolhido?', ['Desliga', 'Aparece junto', 'Fica de fora'], 2, 'Isso! Continua ligado, mas não passa.', 'Olhe o aparelho que não aparece. Ele desligou?', { cenario: () => ['tv', [1, 1, 1], 1, {}] }),
    ] },
    { nome: 'Varie', micro: 'A tabela do MUX', ganho: 'Você fez a tabela do MUX', telas: [
      tv('', { modo: 'linha', dadas: [0, 1, 6, 7], conta: e => `controle ${e[2]}`, instr: e => `Controle em ${e[2]}. A tela tem imagem?`, porque: e => `O ${e[2]} escolhe ${e[2] ? 'a antena' : 'o videogame'}. Está ligad${e[2] ? 'a' : 'o'}?`, ok: 'Com 0, a tela copia o videogame. Com 1, copia a antena.' }),
      { tipo: 'toque', instr: 'Ponha imagem na tela sem mexer no controle.', circ: muxC(0, 0, 1), alvo: e => e.val.l === 1 && e.val.esc === 1, cenario: naTv, ok: 'O 1 escolhe a antena: era ela que faltava ligar.' },
    ] },
    { nome: 'Sem ajuda', micro: 'Hora do jogo', ganho: 'Você controla o MUX', telas: [
      { tipo: 'toque', instr: 'Quero jogar! Ponha o videogame na tela.', circ: muxC(0, 1, 1), alvo: e => e.val.l === 1 && e.val.esc === 0 && e.val.e0 === 1, cenario: naTv, ok: 'Ligado e escolhido: precisa dos dois.' },
      E('Videogame ligado, antena desligada, controle em 1. Tem imagem?', ['Sim', 'Não'], 1, 'Isso! O escolhido foi a antena, que está desligada.', 'Quem o 1 escolhe? Está ligado?', { emLinha: true, cenario: perguntaTv(1, 0, 1) }),
    ] },
    { nome: 'Desafio', micro: 'Mais aparelhos', ganho: 'Medalha do MUX', telas: [
      E('E se fossem 4 aparelhos: 0, 1, 2 e 3? Quantos bits no controle?', ['1 bit', '2 bits', '4 bits'], 1, 'Isso! 00, 01, 10 e 11: um código para cada um.', 'Com 1 bit só dá para escrever 0 e 1.', { cenario: () => ['tv', [1, 1, 0], 1, {}] }),
      { tipo: 'toque', instr: 'Agora desligue os dois aparelhos.', circ: muxC(1, 1, 1), alvo: e => e.val.e0 + e.val.e1 === 0, cenario: naTv, ok: 'Tela vazia: o MUX só escolhe, ele não cria imagem.' },
      { tipo: 'conceito', titulo: 'Guarde isso!', nome: 'O MUX NA CPU', frase: 'Na CPU, ele escolhe <b>de onde vem</b> o número: da memória ou da conta.', figura: muxC(1, 0, 0, ['memória', 'conta', 'vai p/ CPU']) },
    ] },
  ],
};

export const MODULO_DEC = {
  id: 'dec', titulo: 'Decodificador', historia: 'O painel do elevador', capa: 'mux',
  fases: [
    { nome: 'Conheça', micro: 'O número vira luz', ganho: 'Você usou um decodificador', telas: [
      { tipo: 'zoom', camadas: [
        { titulo: 'O elevador está no andar 2.', cena: 'elevNumero', legenda: 'Ele guarda o número em binário: 10. No painel acende só a luz 2.' },
      ] },
      andares('Leve o elevador ao andar 3.', 3, { mao: true, ok: '11 = 3. Só a luz 3 acendeu.' }),
      { tipo: 'conceito', nome: 'DECODIFICADOR (o número entra, uma luz acende)', frase: 'Entram 2 bits. Das 4 luzes, acende <b>só a do número</b>.', figura: 'cena-elevNumero' },
      E('Os bits são 0 e 1. Qual luz acende?', ['luz 2', 'luz 1', 'luz 0'], 1, 'Isso! 01 é o número 1.', 'O bit da direita vale 1.', { emLinha: true, cenario: ({ visto }) => ['elevador', [0, 1], visto ? 1 : null, {}] }),
    ] },
    { nome: 'Faça igual', micro: 'Cada andar', ganho: 'Você foi a todos os andares', telas: [
      { tipo: 'toque', instr: 'Com o circuito: vá ao andar 2.', circ: decC(0, 0), mao: 'a', alvo: e => so(e, 'l2'), cenario: noElevador, ok: '10 em binário é 2.' },
      { tipo: 'toque', instr: 'Agora vá ao andar 1.', circ: decC(1, 0), alvo: e => so(e, 'l1'), cenario: noElevador, ok: '01 em binário é 1.' },
      E('E com os bits 0 e 0?', ['Nenhuma luz', 'A luz 3', 'A luz 0'], 2, 'Isso! 00 é o térreo, o andar 0.', '00 também é um número. Qual?', { emLinha: true, cenario: ({ visto }) => ['elevador', [0, 0], visto ? 1 : null, {}] }),
    ] },
    { nome: 'Varie', micro: 'A luz do andar 2', ganho: 'Você achou a regra de uma luz', telas: [
      andares('', 2, { modo: 'linha', regra: 'é o 2?', conta: e => `${e.join('')} = ${e[0] * 2 + e[1]}`, resp: ['Apagada', 'Acesa'], instr: e => `Bits ${e.join(' e ')}. A luz 2 acende?`, porque: e => `${e.join('')} é o número ${e[0] * 2 + e[1]}. É o andar 2?`, ok: 'A luz 2 só acende com 10. Cada luz tem a sua regra!' }),
      E('Quantas luzes acendem de cada vez?', ['Uma', 'Duas', 'As quatro'], 0, 'Isso! O elevador só está em um andar.', 'O elevador pode estar em dois andares?', { emLinha: true, cenario: () => ['elevador', [], null, { parado: true }] }),
    ] },
    { nome: 'Sem ajuda', micro: 'De cabeça', ganho: 'Você decodifica de cabeça', telas: [
      E('Quais bits levam ao andar 1?', ['01', '10', '11'], 0, 'Isso! 01 = 1.', 'O da esquerda vale 2. O da direita vale 1.', { emLinha: true, cenario: ({ visto }) => ['elevador', [], 1, { andar: visto ? 1 : 0 }] }),
      { tipo: 'toque', instr: 'Desça para o térreo (andar 0).', circ: decC(1, 1), alvo: e => so(e, 'l0'), cenario: noElevador, ok: '00: térreo!' },
      E('E num prédio com 3 bits, quantos andares?', ['3', '6', '8'], 2, 'Isso! De 000 a 111: 8 andares.', 'Cada bit a mais dobra: 2, 4...', { emLinha: true, cenario: ({ visto }) => ['elevador', [], null, { andares: visto ? 8 : 4, parado: true }] }),
    ] },
    { nome: 'Desafio', micro: 'Viagem completa', ganho: 'Medalha do decodificador', telas: [
      { tipo: 'toque', instr: 'Está no 1. Alguém chamou no 3!', circ: decC(0, 1), alvo: e => so(e, 'l3'), cenario: noElevador, ok: 'Andar 3 = 11.' },
      { tipo: 'toque', instr: 'Agora do 3 para o 2.', circ: decC(1, 1), alvo: e => so(e, 'l2'), cenario: noElevador, ok: 'Bastou mudar um bit: 11 virou 10.' },
      { tipo: 'conceito', titulo: 'Guarde isso!', nome: 'O DECODIFICADOR NA CPU', frase: 'Na CPU, o número é uma ordem. Acende <b>só o fio dela</b>: somar, guardar ou mostrar.', figura: decC(1, 0) },
    ] },
  ],
};

const Sg = (instr, d, extra = {}) => S(instr, d, { cenario: comMicro, ...extra });
export const MODULO_SEG7 = {
  id: 'seg7', titulo: 'Display de 7 segmentos', historia: 'Os números do micro-ondas', capa: 'mux',
  fases: [
    { nome: 'Conheça', micro: 'Sete risquinhos', ganho: 'Você formou o 1', telas: [
      { tipo: 'zoom', camadas: [
        { titulo: 'Faltam 5 segundos para a pipoca!', cena: 'microHora', legenda: 'Olhe bem: o número é feito de risquinhos.' },
        { titulo: 'São sempre 7 risquinhos.', cena: 'microSete', legenda: 'Cada um tem uma letra. Acendendo alguns, aparece o número.' },
      ] },
      Sg('Falta 1 segundo! Forme o 1.', 1, { letras: true, figura: 'seg-1' }),
      { tipo: 'conceito', nome: 'DISPLAY DE 7 SEGMENTOS (7 risquinhos)', frase: 'Cada risquinho é um <b>LED</b> (uma luzinha). Juntos, formam números.', figura: 'cena-microSete' },
    ] },
    { nome: 'Faça igual', micro: 'Copie o número', ganho: 'Você formou o 7 e o 4', telas: [
      Sg('Copie o 7 no micro-ondas.', 7, { letras: true, figura: 'seg-7' }),
      Sg('Agora o 4.', 4, { letras: true, figura: 'seg-4' }),
      E('Qual número acende TODOS os risquinhos?', [['', 'seg-0'], ['', 'seg-8'], ['', 'seg-9']], 1, 'Isso! O 8 usa os 7.', 'Procure um risquinho apagado em cada um.'),
    ] },
    { nome: 'Varie', micro: 'Números com curva', ganho: 'Você formou o 2 e o 3', telas: [
      Sg('Copie o 2.', 2, { letras: true, figura: 'seg-2' }),
      Sg('Copie o 3.', 3, { letras: true, figura: 'seg-3' }),
      E('Do 3 para o 9, o que muda?', ['Acende mais um risquinho', 'Apaga um risquinho', 'Muda tudo'], 0, 'Isso! Só acende o f, na esquerda.', 'Desenhe o 9 em cima do 3.', { figura: 'seg-3>9' }),
    ] },
    { nome: 'Sem ajuda', micro: 'Sem modelo', ganho: 'Você forma números sem modelo', telas: [
      Sg('Acabou o tempo: forme o 0.', 0),
      Sg('Mais 9 segundos: forme o 9.', 9),
      E('Qual número gasta menos luz?', [['', 'seg-7'], ['', 'seg-4'], ['', 'seg-1']], 2, 'Isso! O 1 acende só 2 risquinhos.', 'Conte os risquinhos acesos de cada um.'),
    ] },
    { nome: 'Desafio', micro: 'Do binário ao display', ganho: 'Medalha do display', telas: [
      { tipo: 'conceito', nome: 'DECODIFICADOR DO DISPLAY', frase: 'Entram 4 bits. Ele acende os <b>risquinhos certos</b> sozinho.', figura: dispC('0101') },
      { tipo: 'toque', instr: 'Programe 5 segundos.', circ: dispC('0000'), alvo: e => e.val.d === 5, cenario: microNum, ok: '0101 = 4 + 1 = 5.' },
      { tipo: 'toque', instr: 'A pipoca pede 9 segundos.', circ: dispC('0000'), alvo: e => e.val.d === 9, cenario: microNum, ok: '1001 = 8 + 1 = 9.' },
      { tipo: 'toque', instr: 'E o 10? No hexadecimal ele vira a letra A. Faça!', circ: dispC('0000'), alvo: e => e.val.d === 10, cenario: microNum, ok: '1010 = A. Lembra do módulo 3?' },
    ] },
  ],
};

export const MODULO_CODCOMP = {
  id: 'codcomp', titulo: 'Codificador e comparador', historia: 'O elevador completo', capa: 'mux',
  fases: [
    { nome: 'Conheça', micro: 'A tecla vira número', ganho: 'Você usou um codificador', telas: [
      { tipo: 'zoom', camadas: [
        { titulo: 'Você entra e pressiona a tecla 2.', cena: 'elevTecla', legenda: 'O elevador não entende tecla. Ela vira um número: 10.' },
      ] },
      { tipo: 'toque', instr: 'Pressione a tecla 2.', circ: codC(), mao: 't2', alvo: e => e.val.t2 === 1, cenario: teclas, ok: 'A tecla 2 virou 10.' },
      { tipo: 'conceito', nome: 'CODIFICADOR (a tecla entra, o número sai)', frase: 'É o <b>contrário</b> do decodificador.', figura: 'cena-elevTecla' },
    ] },
    { nome: 'Faça igual', micro: 'Outras teclas', ganho: 'Você codificou 3 teclas', telas: [
      { tipo: 'toque', instr: 'Vá ao andar 3.', circ: codC(), alvo: e => e.val.t3 === 1, cenario: teclas, ok: 'A tecla 3 acendeu os dois bits: 11.' },
      E('A tecla 1 vira qual número?', ['01', '10', '11'], 0, 'Isso! 1 em binário é 01.', 'Qual casa vale 1?', { emLinha: true, cenario: ({ visto }) => ['elevador', [], visto ? 1 : null, { painel: 'teclas', tecla: 1, andar: 0, parado: true }] }),
    ] },
    { nome: 'Varie', micro: 'Subir ou descer?', ganho: 'Você usou o comparador', telas: [
      { tipo: 'zoom', camadas: [
        { titulo: 'Subir ou descer?', cena: 'elevSobe', legenda: 'Ele compara: o andar pedido (3) é maior que o andar atual (0). Sobe!' },
        { titulo: 'Chegou!', cena: 'elevPara', legenda: '3 e 3 são iguais: ele para.' },
      ] },
      { tipo: 'toque', instr: 'Prédio de 2 andares. Faça a luz "sobe" acender.', circ: compC(0, 0), mao: 'a', alvo: e => e.val.g === 1, cenario: sobeDesce, ok: 'Pedido 1, está no 0: A é maior que B.' },
      { tipo: 'conceito', nome: 'COMPARADOR (diz quem é maior)', frase: 'Acende uma de três luzes: <nobr>A &gt; B</nobr> (sobe), <nobr>A = B</nobr> (para) ou <nobr>A &lt; B</nobr> (desce).', figura: 'cena-elevSobe' },
    ] },
    { nome: 'Sem ajuda', micro: 'As três luzes', ganho: 'Você comparou sem ajuda', telas: [
      { tipo: 'toque', instr: 'Agora faça a luz "desce" acender.', circ: compC(0, 0), alvo: e => e.val.p === 1, cenario: sobeDesce, ok: 'Pedido 0, está no 1: A é menor que B.' },
      E('Pediram o 5 e ele está no 5. O que acontece?', ['Sobe', 'Para', 'Desce'], 1, 'Isso! A = B: chegou.', 'Os números são iguais?', { emLinha: true, cenario: ({ visto }) => ['elevador', [], visto ? 1 : null, { painel: 'pedido', pedido: 5, andar: 5, andares: 8, parado: true }] }),
      { tipo: 'toque', instr: 'Faça ele parar no andar 1.', circ: compC(1, 0), alvo: e => e.val.q === 1 && e.val.a === 1, cenario: sobeDesce, ok: '1 e 1: iguais. Porta aberta!' },
    ] },
    { nome: 'Desafio', micro: 'Um prédio alto', ganho: 'Medalha do elevador', telas: [
      { tipo: 'calc', n: 4, modo: 'ula', op: 1, semOp: true, a: '0000', b: '0110', instr: 'Ele está no 6 (B). Peça um andar mais alto (A).', alvo: c => c.a > c.b, sol: { a: '1000' }, cenario: ({ e }) => ['elevador', [], 1, { painel: 'pedido', pedido: parseInt(e.ca.join(''), 2), andar: parseInt(e.cb.join(''), 2), andares: 16, parado: true }], ok: 'A > B: sobe!', erro: '' },
      E('Pedido 1000, atual 0111. Qual bit mostra logo quem é maior?', ['O da esquerda', 'O da direita'], 0, 'Isso! A casa do 8 vale mais que 4 + 2 + 1.', 'Qual casa vale mais?', { figura: 'comp-1000-0111' }),
      { tipo: 'conceito', titulo: 'Guarde isso!', nome: 'QUATRO PEÇAS QUE A CPU USA', frase: 'No módulo 15 elas vão <b>trabalhar juntas</b>.', figura: 'resumo8' },
    ] },
  ],
};
