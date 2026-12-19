// Módulo 12: máquina de estados (4 blocos de 5 fases).
import { MAQ } from './maquinas.js';
const E = (instr, ops, certa, ok, erro, extra = {}) => ({ tipo: 'escolha', instr, ops: ops.map(o => (Array.isArray(o) ? o : [o, 'txt'])), certa, ok, erro, ...extra });
// tela de máquina: sol = botões que resolvem (usado pelos testes)
const M = (nome, instr, alvo, sol, ok, extra = {}) => ({ tipo: 'maq', maq: MAQ[nome], instr, alvo: typeof alvo === 'string' ? (r => r.estado === alvo) : alvo, sol, ok, erro: '', ...extra });
const C = (titulo, nome, frase, figura) => ({ tipo: 'conceito', titulo, nome, frase, figura });

export const MODULO_ESTADO = {
  id: 'estado', titulo: 'Estado = onde estou agora', historia: 'O ventilador que lembra', capa: 'estados',
  fases: [
    { nome: 'Conheça', micro: 'Um botão, três jeitos', ganho: 'Você viu o que é um estado', telas: [
      C('O ventilador lembra onde está.', 'ESTADO (onde a máquina está agora)', 'O mesmo botão faz coisas diferentes. Depende de onde o ventilador <b>está agora</b>: parado, fraco ou forte.', 'maq-fan-FR'),
      M('fan', 'Aperte o botão uma vez.', 'FR', ['aperta'], 'Isso! Saiu de PARADO e foi para FRACO.', { mao: 'aperta' }),
      M('fan', 'Agora deixe o ventilador no FORTE.', 'FO', ['aperta'], 'Isso! Seguiu a seta até FORTE.', { inicio: 'FR' }),
    ] },
    { nome: 'Faça igual', micro: 'Liga e desliga', ganho: 'Você usou dois estados', telas: [
      M('lamp', 'Acenda a lâmpada.', 'L', ['aperta'], 'Isso! APAGADA → ACESA.'),
      M('lamp', 'Agora apague com o MESMO botão.', 'D', ['aperta'], 'Isso! O mesmo botão, agora apagou.', { inicio: 'L' }),
      E('O mesmo botão acende e apaga. Como ele sabe o que fazer?', ['Lembra se está acesa ou apagada', 'Sorteia', 'Sempre acende'], 0, 'Isso! O estado de agora (onde a lâmpada está) decide o próximo.', 'Olhe a bolinha marcada "você está aqui".', { figura: 'maq-lamp-L' }),
    ] },
    { nome: 'Varie', micro: 'Dar a volta', ganho: 'Você previu o próximo estado', telas: [
      M('fan', 'O ventilador está no FORTE. Deixe PARADO.', 'P', ['aperta'], 'Isso! Do FORTE, a seta volta para PARADO.', { inicio: 'FO' }),
      E('O ventilador está FRACO. Apertando 2 vezes, fica...', ['PARADO', 'FORTE', 'FRACO'], 0, 'Isso! FRACO → FORTE → PARADO.', 'Siga as setas: duas vezes.', { figura: 'maq-fan-FR' }),
    ] },
    { nome: 'Sem ajuda', micro: 'Todos os estados', ganho: 'Você passou por todos', telas: [
      M('fan', 'Passe por todos os estados e volte para PARADO.', r => r.estado === 'P' && r.hist.includes('FR') && r.hist.includes('FO'), ['aperta', 'aperta', 'aperta'], 'Isso! Deu a volta completa.'),
      E('Quantos estados tem o ventilador?', ['3', '1', '2'], 0, 'Isso! PARADO, FRACO e FORTE.', 'Conte as bolinhas.', { figura: 'maq-fan' }),
    ] },
    { nome: 'Desafio', micro: 'Você já viu um', ganho: 'Medalha do estado', telas: [
      E('Lembra do contador de 0 a 9? Ele também tem estados. Quantos?', ['10', '9', '2'], 0, 'Isso! Um estado para cada número: 0 a 9.', 'Do 0 até o 9, conte.', { figura: 'seg-0' }),
      C('Guarde isso!', 'MÁQUINA DE ESTADOS', '<b>Estados</b> (bolinhas: onde estou) + <b>setas</b> (o que me faz mudar). É assim que a placa lembra em que passo está.', 'maq-fan-FO'),
    ] },
  ],
};

export const MODULO_SETAS = {
  id: 'setas', titulo: 'Setas e condições', historia: 'A porta com tranca', capa: 'estados',
  fases: [
    { nome: 'Conheça', micro: 'Seguir a seta', ganho: 'Você seguiu uma condição', telas: [
      C('Cada seta é uma regra.', 'SETA (o que faz mudar de estado)', 'Cada seta diz: <b>estando aqui</b>, se acontecer <b>isso</b>, vá para <b>lá</b>.', 'maq-porta-F'),
      M('porta', 'A porta está fechada. Abra.', 'A', ['abrir'], 'Isso! Seguiu a seta "abrir".', { mao: 'abrir' }),
    ] },
    { nome: 'Faça igual', micro: 'Só onde tem seta', ganho: 'Você trancou a porta', telas: [
      M('porta', 'A porta está aberta. Deixe trancada.', 'T', ['fechar', 'trancar'], 'Isso! Primeiro fechar, depois trancar.', { inicio: 'A' }),
      E('A porta está ABERTA. Dá para trancar direto?', ['Não', 'Sim'], 0, 'Isso! Não sai seta "trancar" de ABERTA. Só dá para trancar estando FECHADA.', 'Olhe as setas que saem de ABERTA.', { figura: 'maq-porta-A' }),
    ] },
    { nome: 'Varie', micro: 'Quando não tem seta', ganho: 'Você viu o "nada acontece"', telas: [
      M('porta', 'Com a porta aberta, aperte "trancar" e veja o que acontece.', r => r.ultimo === 'trancar' && r.estado === 'A', ['trancar'], 'Viu? Sem seta, nada muda.', { inicio: 'A', mao: 'trancar' }),
      M('porta', 'Está trancada. Deixe aberta.', 'A', ['destrancar', 'abrir'], 'Isso! Destrancar, depois abrir.', { inicio: 'T' }),
    ] },
    { nome: 'Sem ajuda', micro: 'Ler as setas', ganho: 'Você leu o diagrama', telas: [
      E('Estando em FECHADA, quais setas saem?', ['abrir e trancar', 'só abrir', 'destrancar'], 0, 'Isso! Duas setas saem de FECHADA.', 'Olhe as setas que começam em FECHADA.', { figura: 'maq-porta-F' }),
      M('porta', 'Faça: abrir, fechar e trancar.', r => r.estado === 'T' && r.hist.includes('A'), ['abrir', 'fechar', 'trancar'], 'Isso! Três setas seguidas.'),
    ] },
    { nome: 'Desafio', micro: 'O desenho da regra', ganho: 'Medalha das setas', telas: [
      E('Para que serve cada seta?', ['Diz para onde ir quando algo acontece', 'Mostra a cor da porta'], 0, 'Isso! A seta é a regra.', 'Lembre: estando aqui, se acontecer isso, vá para lá.', { figura: 'maq-porta-T' }),
      C('Guarde isso!', 'ESTADO + O QUE ACONTECEU = PRÓXIMO ESTADO', 'O próximo estado depende de <b>onde estou</b> e do <b>que aconteceu</b>. Sem seta, fica onde está.', 'maq-porta-A'),
    ] },
  ],
};

export const MODULO_SINAL = {
  id: 'sinal', titulo: 'Semáforo', historia: 'O semáforo da escola', capa: 'estados',
  fases: [
    { nome: 'Conheça', micro: 'O tempo troca a cor', ganho: 'Você fez o semáforo andar', telas: [
      C('O semáforo é uma máquina de estados.', 'SEMÁFORO (3 estados que trocam com o tempo)', 'Cada cor é um estado. Quando passa o <b>tempo</b>, segue a seta para a próxima cor.', 'maq-sinal-V'),
      M('sinal', 'Aperte "tempo" até chegar no amarelo.', 'AM', ['tempo'], 'Isso! VERDE → AMARELO.', { mao: 'tempo' }),
      M('sinal', 'Agora chegue no vermelho.', 'VM', ['tempo'], 'Isso! AMARELO → VERMELHO.', { inicio: 'AM' }),
    ] },
    { nome: 'Faça igual', micro: 'A volta completa', ganho: 'Você deu a volta', telas: [
      E('Depois do VERMELHO vem...', ['VERDE', 'AMARELO'], 0, 'Isso! A seta do vermelho volta para o verde.', 'Siga a seta que sai do VERMELHO.', { figura: 'maq-sinal-VM' }),
      M('sinal', 'Dê uma volta completa até o verde de novo.', r => r.estado === 'V' && r.passos >= 3, ['tempo', 'tempo', 'tempo'], 'Isso! Verde, amarelo, vermelho, verde.'),
    ] },
    { nome: 'Varie', micro: 'O botão do pedestre', ganho: 'Você usou duas entradas', telas: [
      C('Agora com botão para atravessar.', 'BOTÃO DE PEDESTRE (mais uma entrada)', 'No VERDE, o amarelo vem depois de <b>3 tempos</b>. Mas, se o pedestre apertar o <b>botão</b>, vai na hora.', 'maq-ped-V'),
      M('ped', 'Aperte o botão de pedestre.', 'AM', ['botão'], 'Sem o botão: 3 tempos. Com o botão: na hora!', { mao: 'botão' }),
      E('No VERMELHO, o botão de pedestre faz...', ['Nada muda', 'Fica verde na hora', 'Vai para o amarelo'], 0, 'Isso! Não sai seta "botão" do vermelho. Só o tempo tira de lá.', 'Olhe as setas que saem do VERMELHO.', { figura: 'maq-ped-VM' }),
    ] },
    { nome: 'Sem ajuda', micro: 'Escolher a entrada', ganho: 'Você controlou o semáforo', telas: [
      M('ped', 'Do vermelho, chegue no amarelo do jeito mais rápido.', r => r.estado === 'AM' && r.passos <= 2, ['tempo', 'botão'], 'Isso! Tempo até o verde, depois o botão.', { inicio: 'VM' }),
      M('ped', 'No vermelho, aperte "botão". O que muda?', r => r.ultimo === 'botão' && r.estado === 'VM', ['botão'], 'Nada mudou: não tem seta "botão" no vermelho.', { inicio: 'VM' }),
    ] },
    { nome: 'Desafio', micro: 'O semáforo na placa', ganho: 'Medalha do semáforo', telas: [
      E('Na placa, quem faz o "tempo" passar?', ['O contador do clock (o relógio da placa)', 'O pedestre'], 0, 'Isso! O contador avisa quando passou o tempo.', 'Lembre: clock + contador = tempo.', { figura: 'cena-milhoes' }),
      C('Guarde isso!', 'CONTADOR + MÁQUINA DE ESTADOS', 'O <b>contador</b> mede o tempo. A <b>máquina de estados</b> decide a cor. Juntos, fazem um semáforo de LEDs na placa.', 'maq-sinal-AM'),
    ] },
  ],
};

export const MODULO_SENHA = {
  id: 'senha', titulo: 'Fechadura com senha', historia: 'A fechadura do jogo', capa: 'estados',
  fases: [
    { nome: 'Conheça', micro: 'Cada acerto é um estado', ganho: 'Você abriu o cofre', telas: [
      C('A fechadura lembra quantos números você acertou.', 'FECHADURA COM SENHA', 'A senha é <b>3, 7</b>. Cada número certo leva para um estado novo. Errou, volta para o INÍCIO.', 'maq-senha2-I'),
      M('senha2', 'Digite a senha: 3, depois 7.', 'AB', ['3', '7'], 'Isso! INÍCIO → TEM 3 → ABERTO.', { mao: '3' }),
    ] },
    { nome: 'Faça igual', micro: 'Errou, volta', ganho: 'Você viu o erro voltar', telas: [
      M('senha2', 'Aperte 3 e depois 1. Veja o que acontece.', r => r.ultimo === '1' && r.estado === 'I', ['3', '1'], 'Viu? Errou o segundo número e voltou para o INÍCIO.'),
      E('Errou um número. A fechadura volta para...', ['INÍCIO', 'ABERTO', 'fica onde está'], 0, 'Isso! Tem que começar de novo.', 'Leia a regra embaixo do diagrama.', { figura: 'maq-senha2-T3' }),
    ] },
    { nome: 'Varie', micro: 'Abrir e fechar', ganho: 'Você usou a volta', telas: [
      M('senha2', 'Abra a fechadura e depois feche.', r => r.hist.includes('AB') && r.estado === 'I' && r.ultimo === 'fechar', ['3', '7', 'fechar'], 'Isso! Fechar leva de volta ao INÍCIO.'),
      E('Digitando 7, 3, 7, a fechadura...', ['Abre', 'Não abre'], 0, 'Isso! O primeiro 7 volta ao início, depois 3 e 7 abrem.', 'Siga um número de cada vez.', { figura: 'maq-senha2-I' }),
    ] },
    { nome: 'Sem ajuda', micro: 'Senha de 3 números', ganho: 'Você abriu a senha longa', telas: [
      M('senha3', 'Senha nova de 3 números: 3, 7, 1. Abra!', 'AB', ['3', '7', '1'], 'Isso! Três acertos, três estados, aberto.'),
      M('senha3', 'Você digitou 3 e 7. Erre de propósito e veja.', r => r.estado === 'I' && r.passos === 1, ['3'], 'Viu? Perdeu tudo e voltou para o INÍCIO.', { inicio: 'T37' }),
    ] },
    { nome: 'Desafio', micro: 'Quantos estados?', ganho: 'Medalha da máquina de estados', telas: [
      E('De quantos estados uma senha de 4 números precisa?', ['5', '4', '10'], 0, 'Isso! INÍCIO + um para cada número certo.', 'Conte: começo, 1 certo, 2 certos, 3 certos, aberto.', { figura: 'maq-senha3-T37' }),
      M('senha3', 'Último: comece com um erro e abra mesmo assim.', r => r.estado === 'AB' && r.hist[0] === 'I', ['1', '3', '7', '1'], 'Isso! Errar no começo não atrapalha: é só começar de novo.'),
      C('Guarde isso!', 'MÁQUINA DE ESTADOS NA PLACA', 'Senha, porta, semáforo, jogos: tudo é <b>estado + setas</b>. No módulo 14, isso vira código (instruções para a placa) na Tang Primer 20K (a nossa placa FPGA).', 'maq-senha3-AB'),
    ] },
  ],
};
