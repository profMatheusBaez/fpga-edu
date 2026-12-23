// Módulo 10: flip-flops e registradores (4 blocos de 5 fases), cada bloco com a sua cena.
const E = (instr, ops, certa, ok, erro, extra = {}) => ({ tipo: 'escolha', instr, ops: ops.map(o => (Array.isArray(o) ? o : [o, 'txt'])), certa, ok, erro, ...extra });
// tela de registrador: sol = passos que resolvem (usado pelos testes): 'p' pulso, 'dK' muda o dado K, 'e' muda a entrada, 'l' muda a carga
const R = (instr, n, modo, alvo, sol, ok, extra = {}) => ({ tipo: 'reg', instr, n, modo, alvo, sol, ok, erro: '', ...extra });
const FF = (instr, alvo, sol, ok, extra) => R(instr, 1, 'paralelo', alvo, sol, ok, extra);
const R4 = (instr, alvo, sol, ok, extra) => R(instr, 4, 'paralelo', alvo, sol, ok, extra);
const D4 = (instr, alvo, sol, ok, extra) => R(instr, 4, 'desloca', alvo, sol, ok, extra);
const C4 = (instr, alvo, sol, ok, extra) => R(instr, 4, 'carga', alvo, sol, ok, extra);
// passos para escrever um número nos dados (a partir de 0000)
const escreve = (bits, de = '0000') => [...bits].flatMap((b, i) => (b !== de[i] ? ['d' + i] : []));

// ---------- cenas ----------
const naFoto = ({ e, toca, guia }) => { const r = e.reg; return ['foto', [r.d[0], r.q[0]], 1, { bate: r.bate, toca, guia, onda: r.fotos.length ? r.fotos : [{ p: 0, d: r.d[0], q: r.q[0] }], linhas: [['cachorro', 'd', '#8b4fd8'], ['clique', 'p', '#0097a7'], ['foto', 'q', '#1fa463']] }]; };
const nasGavetas = ({ e, toca, guia }) => { const r = e.reg; return ['gavetas', [], 1, { d: r.d, q: r.q, bate: r.bate, toca, guia, ...(e.t.modo === 'carga' ? { cad: r.load } : {}) }]; };
const noLetreiro = ({ e, toca, guia }) => { const r = e.reg; return ['letreiro', [], 1, { q: r.q, ent: r.ent, bate: r.bate, toca, guia }]; };
const cena = (nome, ents, op = {}, depois = {}) => ({ visto }) => [nome, ents, visto ? 1 : null, visto ? { ...op, ...depois } : op];
const aberta = (nome, ents, op = {}) => () => [nome, ents, 1, op];

export const MODULO_FFD = {
  id: 'ffd', titulo: 'Flip-flop D', historia: 'A foto do cachorro', capa: 'flipflop',
  fases: [
    { nome: 'Conheça', micro: 'Clique!', ganho: 'Você usou um flip-flop', telas: [
      { tipo: 'zoom', camadas: [
        { titulo: 'Clique! A foto guardou o cachorro acordado.', cena: 'fotoClique', legenda: 'Ela guarda o que estava na frente bem na hora do clique.' },
        { titulo: 'O cachorro dormiu. E a foto?', cena: 'fotoMudou', legenda: 'Continua igual. A foto não muda sozinha.' },
      ] },
      FF(r => (r.d[0] ? 'Agora tire a foto.' : 'Acorde o cachorro.'), r => r.q === '1', ['d0', 'p'], 'Clique dado, 1 guardado.', { soCena: true, cenario: naFoto, ondeClicar: 'no cachorro e no botão da foto', mao: r => (r.d[0] ? 'p' : 'd0') }),
      { tipo: 'conceito', nome: 'FLIP-FLOP D (a câmera de um bit)', frase: 'No <b>pulso</b>, ele guarda o <b>dado</b>. Até o próximo pulso, não muda.', figura: 'r1-1-1' },
    ] },
    { nome: 'Faça igual', micro: 'Sem clique, sem mudança', ganho: 'Você viu o flip-flop segurar', telas: [
      FF('No circuito: ponha o cachorro para dormir (dado 0).', r => r.ultimo === 'd0' && r.d === '0' && r.q === '1', ['d0'], 'O dado mudou, mas o guardado continua 1.', { inicio: { d: '1', q: '1' }, mao: 'd0', cenario: naFoto }),
      FF('Agora tire outra foto (pulso).', r => r.q === '0', ['p'], 'Agora sim: guardou o 0.', { inicio: { d: '0', q: '1' }, mao: 'p', cenario: naFoto }),
      E('Quando o flip-flop copia o dado?', ['O tempo todo', 'Só no pulso'], 1, 'Isso! Como o clique da foto.', 'A foto muda sem ninguém clicar?', { emLinha: true, cenario: aberta('foto', [0, 1]) }),
    ] },
    { nome: 'Varie', micro: 'O que saiu na foto?', ganho: 'Você previu a foto', telas: [
      E('O cachorro está acordado. Vou clicar. O que sai na foto?', ['Ele acordado', 'Ele dormindo'], 0, 'Isso! A foto copia o momento do clique.', 'Olhe para o cachorro agora.', { emLinha: true, cenario: cena('foto', [1, 1], {}, { bate: true }) }),
      E('A foto mostra 1. O cachorro dorme e ninguém clica. A foto mostra...', ['0', '1'], 1, 'Isso! Sem clique, nada muda.', 'Alguém clicou?', { emLinha: true, cenario: cena('foto', [0, 1]) }),
      FF('Deixe a foto em 0.', r => r.q === '0' && r.ultimo === 'p', ['d0', 'p'], 'Cachorro dormindo e um clique.', { inicio: { d: '1', q: '1' }, cenario: naFoto }),
    ] },
    { nome: 'Sem ajuda', micro: 'Três fotos', ganho: 'Você controlou cada pulso', telas: [
      FF('Tire 3 fotos: acordado, dormindo, acordado.', r => r.hist.slice(-3).join('') === '101', ['d0', 'p', 'd0', 'p', 'd0', 'p'], '1, 0, 1: um pulso para cada.', { cenario: naFoto }),
      E('Qual peça só muda na hora do pulso?', ['O flip-flop', 'A trava SR', 'A porta AND'], 0, 'Isso! Na trava e na AND, a saída muda na hora.', 'Qual delas funciona como uma câmera?', { cenario: aberta('foto', [0, 1]) }),
    ] },
    { nome: 'Desafio', micro: 'Guardar e segurar', ganho: 'Medalha do flip-flop', telas: [
      FF('Guarde o 1. Depois deixe o cachorro dormir, sem perder a foto.', r => r.hist.includes('1') && r.q === '1' && r.d === '0', ['d0', 'p', 'd0'], 'O 1 ficou seguro na foto.', { cenario: naFoto }),
      E('Quantos bits cabem em um flip-flop?', ['4', '8', '1'], 2, 'Isso! Uma câmera, uma foto, um bit.', 'A foto mostra 0 ou 1. Quantos bits são?', { emLinha: true, cenario: cena('foto', [1, 1]) }),
      { tipo: 'conceito', titulo: 'Guarde isso!', nome: 'MILHARES DE CÂMERAS', frase: 'A placa Tang Primer 20K tem <b>milhares</b> de flip-flops.', figura: 'cena-fotoClique' },
    ] },
  ],
};

const Gv = (instr, alvo, sol, ok, extra = {}) => R4(instr, alvo, sol, ok, { cenario: nasGavetas, ...extra });
export const MODULO_REG4 = {
  id: 'reg4', titulo: 'Registrador de 4 bits', historia: 'O armário de 4 gavetas', capa: 'flipflop',
  fases: [
    { nome: 'Conheça', micro: 'Quatro de uma vez', ganho: 'Você guardou 4 bits', telas: [
      { tipo: 'zoom', camadas: [
        { titulo: 'Quatro bolinhas, quatro gavetas vazias.', cena: 'gavAntes', legenda: 'Uma foto guarda 1 bit. E para guardar 4 de uma vez?' },
        { titulo: 'Um pulso só: clac!', cena: 'gavDepois', legenda: 'As 4 gavetas guardam juntas. 1010 é o número 10.' },
      ] },
      Gv(r => (r.d.join('') === '0100' ? 'Agora guarde.' : 'Quero guardar o 4. Mude só a bolinha que vale 4.'), r => r.q === '0100', ['d1', 'p'], '0100 = 4. As 4 gavetas de uma vez.', { soCena: true, ondeClicar: 'nas bolinhas e em GUARDAR', mao: r => (r.d.join('') === '0100' ? 'p' : 'd1') }),
      { tipo: 'conceito', nome: 'REGISTRADOR (4 flip-flops juntos)', frase: 'Um <b>único pulso</b> guarda os 4 bits.', figura: 'r4-1010' },
    ] },
    { nome: 'Faça igual', micro: 'Guardar o 5', ganho: 'Você guardou o 5', telas: [
      Gv('No circuito, guarde o número 5.', r => r.n === 5, [...escreve('0101'), 'p'], '4 + 1 = 5: 0101.'),
      E('Quantos pulsos foram para guardar os 4 bits?', ['4', '1', '2'], 1, 'Isso! O pulso chega nas 4 gavetas juntas.', 'Quantas vezes você clicou em guardar?', { emLinha: true, cenario: aberta('gavetas', [], { d: '0101', q: '0101' }) }),
    ] },
    { nome: 'Varie', micro: 'O maior número', ganho: 'Você guardou o 15', telas: [
      Gv('Guarde o maior número que cabe.', r => r.n === 15, [...escreve('1111'), 'p'], '8 + 4 + 2 + 1 = 15.'),
      E('Mudei as bolinhas de cima, sem guardar. Que número está guardado?', ['0', '9', '6'], 1, 'Isso! Sem pulso, as gavetas não mudam.', 'Olhe dentro das gavetas: 8 + 1.', { emLinha: true, cenario: ({ visto }) => ['gavetas', [], 1, { d: '0110', q: '1001', ...(visto ? {} : { semNum: true }) }] }),
    ] },
    { nome: 'Sem ajuda', micro: 'Um número por vez', ganho: 'Você trocou o número guardado', telas: [
      Gv('Guarde o 6. Depois troque pelo 9.', r => r.hist.length >= 2 && r.hist.at(-2) === '0110' && r.q === '1001', [...escreve('0110'), 'p', ...escreve('1001', '0110'), 'p'], 'Um registrador guarda um número por vez.'),
      E('O 9 entrou nas gavetas. E o 6, onde está?', ['Junto com o 9', 'Sumiu: o 9 entrou no lugar'], 1, 'Isso! Cada pulso troca tudo.', 'São só 4 gavetas. Cabem dois números?', { cenario: aberta('gavetas', [], { d: '1001', q: '1001' }) }),
    ] },
    { nome: 'Desafio', micro: 'O registrador da CPU', ganho: 'Medalha do registrador', telas: [
      E('Se o armário tiver 8 gavetas, qual é o maior número?', ['16', '80', '255'], 2, 'Isso! 8 bits é um byte: de 0 a 255.', 'Some todas as gavetas, ou lembre do byte.', { emLinha: true, cenario: () => ['gavetas', [], 1, { oito: true }] }),
      Gv('A CPU (o cérebro do computador) quer guardar o 3. Ajude!', r => r.n === 3, [...escreve('0011'), 'p'], '0011 = 3, pronto para a conta.'),
      { tipo: 'conceito', titulo: 'Guarde isso!', nome: 'REGISTRADOR = UM NÚMERO GUARDADO', frase: 'No módulo 15, dois armários, <b>A e B</b>, guardam os números da soma.', figura: 'cena-gavDepois' },
    ] },
  ],
};

const Lt = (instr, alvo, sol, ok, extra = {}) => D4(instr, alvo, sol, ok, { cenario: noLetreiro, ...extra });
export const MODULO_DESLOCA = {
  id: 'desloca', titulo: 'Luzes que andam', historia: 'O letreiro da loja', capa: 'flipflop',
  fases: [
    { nome: 'Conheça', micro: 'Um passo por pulso', ganho: 'Você fez a luz andar', telas: [
      { tipo: 'zoom', camadas: [
        { titulo: 'O letreiro da loja: a luz está na casa 1.', cena: 'letAntes', legenda: 'Ela parece correr. Como?' },
        { titulo: 'Um pulso: ela passou para a casa 2.', cena: 'letDepois', legenda: 'Cada casa entrega o que tem para a vizinha.' },
      ] },
      Lt(r => (r.ent ? 'Agora dê um pulso.' : 'Acenda a luz que vai entrar.'), r => r.q === '1000', ['e', 'p'], 'O 1 entrou na casa 1.', { soCena: true, ondeClicar: 'na luz que entra e no PULSO', mao: r => (r.ent ? 'p' : 'e') }),
      { tipo: 'conceito', nome: 'REGISTRADOR QUE DESLOCA', frase: 'A cada pulso, os bits <b>andam uma casa</b>.', figura: 'rd-0100' },
    ] },
    { nome: 'Faça igual', micro: 'Até o fim', ganho: 'Você levou a luz até o fim', telas: [
      Lt('Leve a luz até a casa 4.', r => r.q === '0001', ['p', 'p', 'p'], 'Três pulsos, três passos.', { inicio: { q: '1000' }, mao: 'p' }),
      E('A luz está na casa 4 e vai entrar 0. O que aparece depois do pulso?', ['1000', '0001', '0000'], 2, 'Isso! Ela saiu pela ponta.', 'Todas andam uma casa. Para onde vai a última?', { emLinha: true, cenario: aberta('letreiro', [], { q: '0001', ent: 0 }) }),
    ] },
    { nome: 'Varie', micro: 'Duas luzes juntas', ganho: 'Você montou 1100', telas: [
      Lt('Faça duas luzes seguidas: 1100.', r => r.q === '1100', ['e', 'p', 'p'], 'Entrou um 1 em cada pulso.'),
      E('Está 1100 e vai entrar 0. Depois do pulso fica...', ['0110', '1110', '1100'], 0, 'Isso! As duas andaram juntas.', 'Ande com cada luz uma casa para a direita.', { emLinha: true, cenario: ({ visto }) => ['letreiro', [], 1, visto ? { q: '0110', ent: 0 } : { q: '1100', ent: 0 }] }),
    ] },
    { nome: 'Sem ajuda', micro: 'Uma sim, uma não', ganho: 'Você montou 1010', telas: [
      Lt('Faça uma sim, uma não: 1010.', r => r.q === '1010', ['e', 'p', 'e', 'p', 'e', 'p'], 'Entrou 1, depois 0, depois 1.'),
      E('Quantos pulsos a luz leva da casa 1 até a casa 4?', ['4', '3', '1'], 1, 'Isso! Um passo por pulso: 2, 3, 4.', 'Conte os passos, não as casas.', { emLinha: true, cenario: aberta('letreiro', [], { q: '1000', ent: 0 }) }),
    ] },
    { nome: 'Desafio', micro: 'A luz que corre', ganho: 'Medalha das luzes que andam', telas: [
      Lt('Faça UMA luz atravessar o letreiro inteiro, da casa 1 até a 4.', r => r.hist.slice(-4).join(',') === '1000,0100,0010,0001', ['e', 'p', 'e', 'p', 'p', 'p'], 'Entrou um 1 e depois só 0.'),
      { tipo: 'conceito', titulo: 'Guarde isso!', nome: 'O CLOCK EMPURRA AS LUZES', frase: 'Com o clock dando os pulsos, a luz <b>corre sozinha</b> nos LEDs da placa.', figura: 'rd-0010' },
    ] },
  ],
};

const Cd = (instr, alvo, sol, ok, extra = {}) => C4(instr, alvo, sol, ok, { cenario: nasGavetas, ...extra });
export const MODULO_CARGA = {
  id: 'carga', titulo: 'Carregar só quando mandar', historia: 'O armário com cadeado', capa: 'flipflop',
  fases: [
    { nome: 'Conheça', micro: 'O cadeado', ganho: 'Você usou a carga', telas: [
      { tipo: 'zoom', camadas: [
        { titulo: 'O armário ganhou um cadeado.', cena: 'cadFechado', legenda: 'Trancado: veio o pulso e nada entrou. O 9 está protegido.' },
        { titulo: 'Cadeado aberto.', cena: 'cadAberto', legenda: 'Agora o pulso funcionou: entrou o 6.' },
      ] },
      Cd(r => (r.load ? 'Agora guarde.' : 'Abra o cadeado.'), r => r.q === '0110', ['l', 'p'], 'Aberto + pulso: entrou o 6.', { soCena: true, ondeClicar: 'no cadeado e em GUARDAR', inicio: { d: '0110' }, mao: r => (r.load ? 'p' : 'l') }),
      { tipo: 'conceito', nome: 'CARGA (deixa o número entrar)', frase: '<b>1</b>: o pulso guarda. <b>0</b>: o pulso não muda nada.', figura: 'cena-cadFechado' },
    ] },
    { nome: 'Faça igual', micro: 'Trancado', ganho: 'Você viu a carga bloquear', telas: [
      Cd('A carga está em 0. Mude um bit e dê um pulso.', r => r.ultimo === 'p' && r.load === 0 && r.q === '0110' && r.d !== '0110', ['d0', 'p'], 'Trancado: o 6 continua lá.', { inicio: { d: '0110', q: '0110' } }),
      E('Trancado, com o 6 dentro. Dou um pulso. Que número fica?', ['14', '0', '6'], 2, 'Isso! Nada entra com o cadeado fechado.', 'O cadeado está aberto?', { emLinha: true, cenario: cena('gavetas', [], { d: '1110', q: '0110', cad: 0 }, { bate: true }) }),
    ] },
    { nome: 'Varie', micro: 'Carregar o 9', ganho: 'Você carregou o 9', telas: [
      Cd('Carregue o 9.', r => r.n === 9, [...escreve('1001'), 'l', 'p'], '8 + 1 = 9, com a carga em 1.'),
      E('Quem decide se o pulso vai guardar?', ['A carga', 'As bolinhas', 'O número guardado'], 0, 'Isso! A carga é a permissão, como o enable.', 'O que muda quando você abre o cadeado?', { cenario: aberta('gavetas', [], { d: '1001', q: '1001', cad: 1 }) }),
    ] },
    { nome: 'Sem ajuda', micro: 'Guardar e proteger', ganho: 'Você protegeu o número', telas: [
      Cd('Carregue o 12. Depois tranque.', r => r.n === 12 && r.load === 0, [...escreve('1100'), 'l', 'p', 'l'], 'O 12 está protegido.'),
      E('O que precisa para um número novo entrar?', ['Só o pulso', 'Carga em 1 e um pulso', 'Só a carga em 1'], 1, 'Isso! Permissão e momento.', 'Abrir o cadeado já guarda?', { cenario: aberta('gavetas', [], { d: '0011', q: '1100', cad: 0 }) }),
    ] },
    { nome: 'Desafio', micro: 'A ordem da CPU', ganho: 'Medalha da carga', telas: [
      Cd('A CPU deu uma ordem: "carregue o 5".', r => r.n === 5, [...escreve('0101'), 'l', 'p'], 'Ordem cumprida: 5 guardado.'),
      Cd('Troque o 5 pelo 10 e tranque.', r => r.n === 10 && r.load === 0, ['d0', 'd1', 'd2', 'd3', 'l', 'p', 'l'], '1010 = 10, protegido.', { inicio: { d: '0101', q: '0101' } }),
      { tipo: 'conceito', titulo: 'Guarde isso!', nome: 'DADO + CARGA + PULSO', frase: 'É assim que a CPU guarda um número. Você vai usar no <b>módulo 15</b>.', figura: 'cena-cadAberto' },
    ] },
  ],
};
