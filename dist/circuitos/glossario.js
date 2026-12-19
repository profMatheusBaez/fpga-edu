// Definições curtas, em linguagem simples, de tudo que aparece no simulador e nas explicações.
// Usadas no painel "O que é isso?" do tabuleiro e nas palavras destacadas dos conceitos.

export const GLOSSARIO = {
  'zona-entrada': { nome: 'Zona de ENTRADA', def: 'Onde ficam as peças que MANDAM bits para o circuito: chaves e bits 0 e 1. Todo circuito começa aqui.' },
  'zona-regra': { nome: 'Zona da REGRA (lógica)', def: 'Onde ficam as portas lógicas e as memórias. Elas recebem os bits da entrada, seguem uma regra e decidem o resultado.' },
  'zona-saida': { nome: 'Zona de SAÍDA', def: 'Onde fica o resultado: as luzes mostram o bit que a regra calculou. Entrada, regra e saída: é assim em todo circuito e em todo computador.' },
  bit: { nome: 'Bit', def: 'A menor informação que existe no computador. Só pode valer 1 (tem energia passando) ou 0 (sem energia).' },
  energia: { nome: 'Corrente elétrica', def: 'Energia andando pelo fio. No simulador, aparece como pontinhos amarelos correndo no fio laranja. Com energia, o bit é 1; sem energia, é 0.' },
  um: { nome: 'Bit 1', def: 'Fica na zona de ENTRADA. Manda o valor 1 (ligado) o tempo todo pelo fio. Pense numa pilha que está sempre ligada.' },
  zero: { nome: 'Bit 0', def: 'Fica na zona de ENTRADA. Manda o valor 0 (desligado) o tempo todo pelo fio.' },
  gaveta: { nome: 'Gaveta', def: 'O estoque de peças da missão. Clique numa peça da gaveta para colocá-la no tabuleiro. O número (×1, ×2) diz quantas ainda restam.' },
  tabuleiro: { nome: 'Tabuleiro', def: 'A mesa onde você monta o circuito. Arraste as peças para organizar.' },
  envia: { nome: 'Pino que envia', def: 'A bolinha do lado DIREITO de uma peça. É por ela que o bit SAI da peça. Pode ter vários fios. (Não confunda com a zona de SAÍDA: até a chave, que fica na ENTRADA, tem um pino que envia.)' },
  recebe: { nome: 'Pino que recebe', def: 'A bolinha do lado ESQUERDO de uma peça. É por ela que o bit CHEGA na peça. Recebe só um fio. (Não confunda com a zona de ENTRADA: até a luz, que fica na SAÍDA, tem um pino que recebe.)' },
  pino: { nome: 'Pino', def: 'As bolinhas onde os fios se ligam. Na placa de verdade, os pinos são as perninhas de metal do chip.' },
  solta: { nome: 'Pino sem fio', def: 'Um pino que recebe, mas está sem fio. Fica com borda vermelha. A peça não sabe o que fazer: ligue um fio nele.' },
  fio: { nome: 'Fio', def: 'Leva o bit do pino que envia até o pino que recebe. Laranja com pontinhos andando = energia passando (1). Azul parado = sem energia (0). Clique no fio para apagá-lo.' },
  etiqueta: { nome: 'Etiqueta do fio', def: 'O quadradinho no meio do fio mostra o valor que ele está levando agora: 1 ou 0.' },
  devolver: { nome: 'Botão ✕', def: 'Devolve a peça para a gaveta. Os fios ligados nela também somem.' },
  luz: { nome: 'Luz (LED)', def: 'Fica na zona de SAÍDA. Mostra o bit que chega no pino dela: acesa = 1, apagada = 0. Na placa de verdade é um LED.' },
  chave: { nome: 'Chave', def: 'Fica na zona de ENTRADA. Uma peça que você liga e desliga com um clique. Bolinha à esquerda = 0, à direita = 1. É como o botão de um controle.' },
  porta: { nome: 'Porta lógica', def: 'Fica na zona da REGRA. Recebe bits, segue uma regra e devolve um bit.' },
  not: { nome: 'Porta NOT (NÃO)', def: 'Faz o contrário: entra 1, sai 0; entra 0, sai 1. Símbolo: triângulo com bolinha na ponta.' },
  and: { nome: 'Porta AND (E)', def: 'Recebe dois bits e só devolve 1 quando os DOIS valem 1. Símbolo: parece a letra D.' },
  or: { nome: 'Porta OR (OU)', def: 'Recebe dois bits e devolve 1 quando PELO MENOS UM vale 1. Símbolo: um escudo deitado.' },
  xor: { nome: 'Porta XOR (OU exclusivo)', def: 'Recebe dois bits e devolve 1 quando eles são DIFERENTES. Símbolo: igual ao OR com uma curva extra atrás.' },
  nand: { nome: 'Porta NAND', def: 'O contrário da AND: só devolve 0 quando os dois bits valem 1.' },
  nor: { nome: 'Porta NOR', def: 'O contrário da OR: só devolve 1 quando os dois bits valem 0.' },
  ff: { nome: 'Memória (flip-flop)', def: 'Guarda 1 bit. Fica na zona da REGRA. Só copia o bit que chega quando bate um pulso de clock. O número no meio é o que ela guarda agora.' },
  clock: { nome: 'Clock', def: 'Um sinal que liga e desliga sem parar, sempre no mesmo ritmo. Ele marca o passo do circuito, como um tambor.' },
  pulso: { nome: 'Pulso de clock', def: 'Uma batida do clock. Em cada pulso, todas as memórias copiam o bit que chega, ao mesmo tempo.' },
  tabela: { nome: 'Tabela-verdade', def: 'Uma lista com todas as posições possíveis das chaves e o que a luz deve fazer em cada uma. O OK testa todas.' },
  ok: { nome: 'Botão OK', def: 'Testa o seu circuito. Ele experimenta todas as posições das chaves e diz se a luz fez o pedido em cada uma.' },
  binario: { nome: 'Sistema binário', def: 'Jeito de escrever números usando só 0 e 1. Cada posição vale o dobro da vizinha da direita: 1, 2, 4, 8...' },
  peso: { nome: 'Peso', def: 'Quanto vale uma lâmpada acesa no número binário: 1, 2, 4, 8, 16... Some os pesos das acesas para achar o número.' },
  byte: { nome: 'Byte', def: 'Um grupo de 8 bits. Com ele dá para escrever os números de 0 a 255.' },
  fpga: { nome: 'FPGA', def: 'Um chip cheio de pecinhas lógicas que você liga do jeito que quiser, como um LEGO eletrônico.' },
  verilog: { nome: 'Verilog', def: 'A linguagem escrita que descreve circuitos para a FPGA. O seu circuito desenhado vira código Verilog.' },
  realimentacao: { nome: 'Realimentação', def: 'Quando o bit que sai de uma peça volta para ela mesma. Com uma memória no caminho, isso faz o circuito mudar a cada pulso.' },
};

// Palavras dos textos que viram termos com definição (a primeira ocorrência em cada tela).
export const PALAVRAS = [
  ['tabela-verdade', 'tabela'], ['flip-flop', 'ff'], ['porta lógica', 'porta'], ['pulso de clock', 'pulso'],
  ['realimentação', 'realimentacao'], ['sistema binário', 'binario'], ['byte', 'byte'], ['FPGA', 'fpga'], ['Verilog', 'verilog'],
  ['corrente elétrica', 'energia'], ['energia', 'energia'], ['clock', 'clock'], ['bits', 'bit'], ['bit', 'bit'], ['pino que envia', 'envia'], ['pino que recebe', 'recebe'], ['fio', 'fio'], ['memória', 'ff'], ['chave', 'chave'],
];
