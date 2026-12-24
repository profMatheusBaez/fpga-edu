// Módulo 12: máquina de estados (4 blocos de 5 fases). Uma cena por bloco: quarto com ventilador,
// porta com tranca, rua com semáforo e baú com senha. Cada bolinha nasce de um momento da cena.
import { MAQ } from './maquinas.js';
const CENAS = { fan: 'quarto', porta: 'porta', sinal: 'rua', ped: 'rua', senha2: 'bau', senha3: 'bau' };
const opDe = nome => ({ pede: nome === 'ped', n: nome === 'senha3' ? 3 : 2 });
const naCena = nome => ({ e, toca, guia }) => { const s = e.maq; return [CENAS[nome], [], 1, { e: s.estado, nada: !!s.nada && !s.falta, cont: s.falta ? 3 - s.falta : 0, passos: s.passos, toca, guia, ...opDe(nome) }]; };
// pergunta com a cena parada num estado; depois da resposta certa, mostra o estado novo
const quadro = (nome, antes, depois = antes, op = {}) => ({ visto }) => [CENAS[nome], [], 1, { e: visto ? depois : antes, ...opDe(nome), ...(visto ? {} : op) }];
const E = (instr, ops, certa, ok, erro, extra = {}) => ({ tipo: 'escolha', instr, ops: ops.map(o => (Array.isArray(o) ? o : [o, 'txt'])), certa, ok, erro, ...extra });
// tela de máquina: sol = botões que resolvem (usado pelos testes)
const M = (nome, instr, alvo, sol, ok, extra = {}) => ({ tipo: 'maq', maq: MAQ[nome], instr, alvo: typeof alvo === 'string' ? (r => r.estado === alvo) : alvo, sol, ok, erro: '', cenario: naCena(nome), ...extra });
const G = (nome, frase, figura, titulo) => ({ tipo: 'conceito', ...(titulo ? { titulo } : {}), nome, frase, figura });
const Z = camadas => ({ tipo: 'zoom', camadas: camadas.map(([titulo, cena, legenda]) => ({ titulo, cena, legenda })) });

export const MODULO_ESTADO = {
  id: 'estado', titulo: 'Estado = onde estou agora', historia: 'O ventilador que lembra', capa: 'estados',
  fases: [
    { nome: 'Conheça', micro: 'Um botão, três jeitos', ganho: 'Você viu o que é um estado', telas: [
      Z([['Que calor! O ventilador está parado.', 'quartoParado', 'Ele tem um botão só.'], ['Botão pressionado: vento fraco.', 'quartoFraco', 'E se pressionar o mesmo botão de novo?']]),
      M('fan', 'Pressione o botão até o vento ficar forte.', 'FO', ['botão', 'botão'], 'O mesmo botão fez coisas diferentes!', { soCena: true, ondeClicar: 'no botão do ventilador', mao: 'botão' }),
      G('ESTADO (como a máquina está agora)', 'Parado, fraco e forte são os 3 <b>estados</b> do ventilador.', 'cena-quartoForte'),
    ] },
    { nome: 'Faça igual', micro: 'Descubra as bolinhas', ganho: 'Você montou o mapa dos estados', telas: [
      M('fan', 'Cada bolinha é um estado. Descubra as 3.', r => r.hist.includes('FO'), ['botão', 'botão'], 'Três momentos do ventilador, três bolinhas.', { descobre: true, mao: 'botão' }),
      E('O mesmo botão faz coisas diferentes. Como o ventilador sabe o que fazer?', ['Ele sorteia', 'Ele lembra o estado de agora', 'Você avisa'], 1, 'Isso! Ele guarda como está agora.', 'O que muda entre um clique e outro?', { cenario: quadro('fan', 'FR') }),
    ] },
    { nome: 'Varie', micro: 'Dar a volta', ganho: 'Você previu o próximo estado', telas: [
      M('fan', 'O vento está forte. Deixe o ventilador parado.', 'P', ['botão'], 'Do FORTE, a seta volta para PARADO.', { inicio: 'FO' }),
      E('Está FRACO. Pressionando o botão 2 vezes, fica...', ['PARADO', 'FORTE', 'FRACO'], 0, 'Isso! Primeiro FORTE, depois PARADO.', 'Siga as setas: uma, duas.', { emLinha: true, figura: 'maq-fan-FR' }),
    ] },
    { nome: 'Sem ajuda', micro: 'A volta inteira', ganho: 'Você passou por todos', telas: [
      M('fan', 'Passe por todos os estados e volte para PARADO.', r => r.estado === 'P' && r.hist.includes('FR') && r.hist.includes('FO'), ['botão', 'botão', 'botão'], 'Deu a volta completa.'),
      E('Está PARADO. Quantas vezes pressionar para ficar FORTE?', ['1', '3', '2'], 2, 'Isso! PARADO, FRACO, FORTE.', 'Conte as setas até FORTE.', { emLinha: true, cenario: quadro('fan', 'P', 'FO') }),
    ] },
    { nome: 'Desafio', micro: 'O modo turbo', ganho: 'Medalha do estado', telas: [
      E('Um ventilador novo tem também o TURBO. Quantos estados ele tem?', ['3', '4', '5'], 1, 'Isso! PARADO, FRACO, FORTE e TURBO.', 'Conte as bolinhas e some o TURBO.', { emLinha: true, figura: 'maq-fan-P' }),
      E('Onde o circuito guarda o estado de agora?', ['Numa porta AND', 'No fio', 'Nos flip-flops'], 2, 'Isso! Flip-flop guarda bit, e o estado é guardado em bits.', 'Qual peça do módulo 10 guarda um valor?', { cenario: quadro('fan', 'FR') }),
      G('MÁQUINA DE ESTADOS', '<b>Bolinhas</b> (como estou agora) e <b>setas</b> (o que me faz mudar).', 'maq-fan-FR', 'Guarde isso!'),
    ] },
  ],
};

export const MODULO_SETAS = {
  id: 'setas', titulo: 'Setas e condições', historia: 'A porta com tranca', capa: 'estados',
  fases: [
    { nome: 'Conheça', micro: 'Seguir a seta', ganho: 'Você seguiu uma condição', telas: [
      Z([['A porta está fechada.', 'portaFechada', 'Dá para abrir ou trancar com a chave.']]),
      M('porta', 'Abra a porta.', 'A', ['abrir'], 'De FECHADA para ABERTA.', { soCena: true, ondeClicar: 'na porta', mao: 'abrir' }),
      G('SETA (o que faz mudar de estado)', 'Estou <b>aqui</b>, acontece <b>isso</b>, vou para <b>lá</b>.', 'maq-porta-F'),
    ] },
    { nome: 'Faça igual', micro: 'Tem seta ou não tem?', ganho: 'Você viu que sem seta nada muda', telas: [
      M('porta', 'A porta está aberta. Deixe trancada.', 'T', ['fechar', 'trancar'], 'Primeiro fechar, depois trancar.', { inicio: 'A' }),
      M('porta', 'Com a porta aberta, tente trancar. O que acontece?', r => r.ultimo === 'trancar' && r.estado === 'A', ['trancar'], 'Sem seta, nada muda.', { inicio: 'A', mao: 'trancar' }),
    ] },
    { nome: 'Varie', micro: 'O caminho de volta', ganho: 'Você abriu a porta trancada', telas: [
      E('A porta está ABERTA. Dá para trancar direto?', ['Sim', 'Não'], 1, 'Isso! De ABERTA só sai a seta "fechar".', 'Olhe as setas que saem de ABERTA.', { emLinha: true, figura: 'maq-porta-A' }),
      M('porta', 'Está trancada. Deixe aberta.', 'A', ['destrancar', 'abrir'], 'Destrancar, depois abrir.', { inicio: 'T' }),
    ] },
    { nome: 'Sem ajuda', micro: 'Ler as setas', ganho: 'Você leu o mapa', telas: [
      E('A porta está FECHADA. O que dá para fazer?', ['só abrir', 'destrancar', 'abrir ou trancar'], 2, 'Isso! Duas setas saem de FECHADA.', 'Olhe as setas que começam em FECHADA.', { emLinha: true, figura: 'maq-porta-F' }),
      M('porta', 'Está trancada. Abra e depois deixe só fechada.', r => r.estado === 'F' && r.hist.includes('A'), ['destrancar', 'abrir', 'fechar'], 'Três setas seguidas.', { inicio: 'T' }),
    ] },
    { nome: 'Desafio', micro: 'Trancada e aberta', ganho: 'Medalha das setas', telas: [
      E('A porta está TRANCADA. Alguém tenta abrir. O que acontece?', ['Nada muda', 'Ela abre', 'Ela destranca'], 0, 'Isso! De TRANCADA não sai a seta "abrir".', 'Existe seta "abrir" saindo de TRANCADA?', { cenario: quadro('porta', 'T') }),
      M('porta', 'Está trancada. Saia de casa e tranque de novo.', r => r.estado === 'T' && r.hist.includes('A'), ['destrancar', 'abrir', 'fechar', 'trancar'], 'Quatro setas. Casa segura!', { inicio: 'T' }),
      G('ONDE ESTOU + O QUE ACONTECEU', 'Os dois juntos dizem o <b>próximo estado</b>. Sem seta, fica igual.', 'maq-porta-A', 'Guarde isso!'),
    ] },
  ],
};

export const MODULO_SINAL = {
  id: 'sinal', titulo: 'Semáforo', historia: 'O semáforo da escola', capa: 'estados',
  fases: [
    { nome: 'Conheça', micro: 'O tempo troca a cor', ganho: 'Você fez o semáforo andar', telas: [
      Z([['Verde: os carros passam.', 'ruaVerde', 'As crianças esperam na calçada.'], ['Vermelho: os carros param.', 'ruaVermelho', 'Agora as crianças atravessam. Quem troca a cor?']]),
      M('sinal', 'Faça o tempo passar até as crianças atravessarem.', 'VM', ['tempo', 'tempo'], 'Verde, amarelo, vermelho.', { soCena: true, ondeClicar: 'no relógio', mao: 'tempo' }),
      G('CADA COR É UM ESTADO', 'Quando passa o <b>tempo</b>, o semáforo muda de estado.', 'cena-ruaVermelho'),
    ] },
    { nome: 'Faça igual', micro: 'A volta completa', ganho: 'Você deu a volta', telas: [
      M('sinal', 'Descubra os 3 estados e volte ao verde.', r => r.estado === 'V' && r.passos >= 3, ['tempo', 'tempo', 'tempo'], 'Verde, amarelo, vermelho, verde.', { descobre: true, mao: 'tempo' }),
      E('Depois do VERMELHO vem...', ['AMARELO', 'VERDE'], 1, 'Isso! A seta do vermelho volta para o verde.', 'Siga a seta que sai do VERMELHO.', { cenario: quadro('sinal', 'VM', 'V') }),
    ] },
    { nome: 'Varie', micro: 'O botão do pedestre', ganho: 'Você usou duas entradas', telas: [
      Z([['Agora tem um botão para atravessar.', 'ruaBotao', 'Sem o botão, o verde dura 3 tempos. Com o botão, acaba na hora.']]),
      M('ped', 'Espere sem o botão: passe 3 tempos.', r => r.estado === 'AM' && r.ultimo === 'tempo', ['tempo', 'tempo', 'tempo'], 'Só no terceiro tempo o verde acabou.', { mao: 'tempo' }),
      M('ped', 'Agora pressione o botão de pedestre.', r => r.estado === 'AM' && r.ultimo === 'botão', ['botão'], 'Com o botão, foi na hora!', { mao: 'botão' }),
    ] },
    { nome: 'Sem ajuda', micro: 'Escolher a entrada', ganho: 'Você controlou o semáforo', telas: [
      M('ped', 'Está vermelho. Chegue no amarelo em só 2 passos.', r => r.estado === 'AM' && r.passos <= 2, ['tempo', 'botão'], 'Tempo até o verde, depois o botão.', { inicio: 'VM' }),
      E('Está VERMELHO. O botão de pedestre faz o quê?', ['Fica verde', 'Vai para o amarelo', 'Nada muda'], 2, 'Isso! Do vermelho, só sai a seta "tempo".', 'Olhe as setas que saem do VERMELHO.', { emLinha: true, figura: 'maq-ped-VM' }),
    ] },
    { nome: 'Desafio', micro: 'O semáforo na placa', ganho: 'Medalha do semáforo', telas: [
      E('Na placa não tem relógio de parede. Quem faz o "tempo" passar?', ['O contador do clock', 'O pedestre', 'O LED'], 0, 'Isso! O contador avisa quando passou o tempo.', 'Qual peça do módulo 11 conta as batidas?', { cenario: quadro('sinal', 'V') }),
      M('ped', 'Dê uma volta completa usando o botão.', r => r.estado === 'V' && r.hist.includes('VM') && r.passos <= 3, ['botão', 'tempo', 'tempo'], 'Botão, tempo, tempo.'),
      G('CONTADOR + MÁQUINA DE ESTADOS', 'O contador mede o <b>tempo</b>. A máquina de estados guarda a <b>cor</b>.', 'maq-ped-AM', 'Guarde isso!'),
    ] },
  ],
};

export const MODULO_SENHA = {
  id: 'senha', titulo: 'Fechadura com senha', historia: 'O baú do jogo', capa: 'estados',
  fases: [
    { nome: 'Conheça', micro: 'Cada acerto é um estado', ganho: 'Você abriu o baú', telas: [
      Z([['Um baú com senha!', 'bauFechado', 'A senha tem 2 números: 3 e depois 7.']]),
      M('senha2', 'Digite a senha: 3, depois 7.', 'AB', ['3', '7'], 'Cada tecla certa acendeu uma luz.', { soCena: true, ondeClicar: 'nas teclas', mao: '3' }),
      G('A FECHADURA LEMBRA OS ACERTOS', 'Cada tecla certa leva para um <b>estado novo</b>.', 'maq-senha2-T3'),
    ] },
    { nome: 'Faça igual', micro: 'Errou, volta', ganho: 'Você viu o erro voltar', telas: [
      M('senha2', 'Erre de propósito: digite 3 e depois 1.', r => r.ultimo === '1' && r.estado === 'I' && r.hist.includes('T3'), ['3', '1'], 'Errou a segunda tecla e voltou para o INÍCIO.', { mao: '3' }),
      E('Você acertou o 3 e errou a próxima. Para onde a fechadura vai?', ['ABERTO', 'INÍCIO', 'Fica no TEM 3'], 1, 'Isso! Tem que começar de novo.', 'Lembre: 3 e depois 1. Para onde foi?', { cenario: quadro('senha2', 'T3', 'I') }),
    ] },
    { nome: 'Varie', micro: 'Abrir e fechar', ganho: 'Você usou a volta', telas: [
      M('senha2', 'Abra o baú e depois feche.', r => r.hist.includes('AB') && r.estado === 'I' && r.ultimo === 'fechar', ['3', '7', 'fechar'], 'Fechar leva de volta ao INÍCIO.'),
      E('Digitando 7, 3, 7, o baú abre?', ['Sim', 'Não'], 0, 'Isso! O primeiro 7 não conta. Depois, 3 e 7 abrem.', 'Siga uma tecla de cada vez nas bolinhas.', { emLinha: true, figura: 'maq-senha2-I' }),
    ] },
    { nome: 'Sem ajuda', micro: 'Senha de 3 números', ganho: 'Você abriu a senha longa', telas: [
      M('senha3', 'Senha nova, com 3 números: 3, 7, 1. Abra!', 'AB', ['3', '7', '1'], 'Três acertos, baú aberto.'),
      E('Já digitou 3 e 7. Falta o 1, mas você digita 7. E agora?', ['Abre', 'Fica no TEM 3 e 7', 'Volta para o INÍCIO'], 2, 'Isso! Perdeu os acertos e começa de novo.', 'Tecla errada volta para onde?', { cenario: quadro('senha3', 'T37', 'I') }),
    ] },
    { nome: 'Desafio', micro: 'Quantos estados?', ganho: 'Medalha da máquina de estados', telas: [
      M('senha3', 'Comece com uma tecla errada e abra mesmo assim.', r => r.estado === 'AB' && r.hist[0] === 'I', ['1', '3', '7', '1'], 'Errar no começo não atrapalha: é só começar de novo.'),
      E('Esta senha tem 3 números e 4 estados. E uma senha de 4 números?', ['4', '10', '5'], 2, 'Isso! O INÍCIO e mais um para cada tecla certa.', 'Um número a mais, quantas bolinhas a mais?', { emLinha: true, figura: 'maq-senha3-T37' }),
      G('TUDO É ESTADO E SETA', 'Ventilador, porta, semáforo e senha: <b>o mesmo desenho</b> serve para todos.', 'maq-senha3-AB', 'Guarde isso!'),
    ] },
  ],
};
