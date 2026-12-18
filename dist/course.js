const COURSE = [
  [
    "Fundamentos digitais",
    "▦",
    "#55e2c1",
    "Bits, sinais e circuitos combinacionais.",
    [
      [
        "Acendendo um LED",
        "Um sinal digital assume os valores 0 ou 1.",
        "Qual valor representa nível lógico alto?",
        [
          "0",
          "1",
          "27"
        ],
        1,
        "on",
        "Altere o sinal constante e observe a lâmpada."
      ],
      [
        "Porta NOT",
        "A porta NOT inverte o valor da entrada.",
        "Se A vale 1, quanto vale NOT A?",
        [
          "0",
          "1",
          "2"
        ],
        0,
        "not",
        "Alterne A e observe a inversão."
      ],
      [
        "Porta AND",
        "A saída AND vale 1 quando ambas as entradas valem 1.",
        "Quando AND produz 1?",
        [
          "Quando qualquer entrada vale 1",
          "Quando ambas valem 1",
          "Sempre"
        ],
        1,
        "and",
        "Teste as quatro combinações de A e B."
      ],
      [
        "Porta OR",
        "A saída OR vale 1 quando pelo menos uma entrada vale 1.",
        "Quanto vale 0 OR 1?",
        [
          "0",
          "1",
          "Indefinido"
        ],
        1,
        "or",
        "Compare OR e AND com uma entrada alta."
      ],
      [
        "Porta XOR",
        "XOR produz 1 quando as entradas são diferentes.",
        "Quanto vale 1 XOR 1?",
        [
          "1",
          "0",
          "2"
        ],
        1,
        "xor",
        "Encontre as combinações que acendem o LED."
      ]
    ]
  ],
  [
    "Verilog essencial",
    "{ }",
    "#63a8ff",
    "Módulos, portas e descrição de hardware.",
    [
      [
        "Seu primeiro módulo",
        "Um módulo Verilog descreve um circuito com portas de entrada e saída.",
        "Qual palavra inicia um módulo?",
        [
          "module",
          "print",
          "begin"
        ],
        0,
        "on",
        "Identifique a saída led no editor."
      ],
      [
        "Atribuição contínua",
        "assign descreve uma conexão combinacional que reage às entradas.",
        "Qual comando descreve uma atribuição contínua?",
        [
          "delay",
          "assign",
          "initial"
        ],
        1,
        "on",
        "Mude a constante atribuída ao LED."
      ],
      [
        "Vetores de bits",
        "Um vetor agrupa bits. reg [3:0] possui quatro posições.",
        "Quantos bits há em [7:0]?",
        [
          "7",
          "8",
          "16"
        ],
        1,
        "vector",
        "Observe a seleção de um bit do vetor."
      ],
      [
        "Operadores bit a bit",
        "Os operadores &, | e ^ atuam sobre bits.",
        "Qual operador representa XOR bit a bit?",
        [
          "&",
          "~",
          "^"
        ],
        2,
        "xor",
        "Troque ^ por | e compare o resultado."
      ],
      [
        "Hierarquia",
        "Um módulo pode instanciar outro para reutilizar um circuito.",
        "O que uma instância representa?",
        [
          "Uma cópia física do circuito descrito",
          "Um arquivo de texto",
          "Um atraso"
        ],
        0,
        "hier",
        "Observe como o módulo auxiliar é conectado."
      ]
    ]
  ],
  [
    "Clock e tempo",
    "◷",
    "#ffc66e",
    "Contadores e circuitos sequenciais.",
    [
      [
        "O sinal de clock",
        "O clock alterna periodicamente. Na borda de subida, o nível muda de 0 para 1.",
        "Qual é a borda de subida?",
        [
          "1 para 0",
          "0 para 1",
          "1 para 1"
        ],
        1,
        "clock",
        "Avance as bordas no simulador."
      ],
      [
        "Contador binário",
        "Um registrador armazena o valor entre bordas de clock.",
        "Um contador de 4 bits representa até quanto?",
        [
          "4",
          "15",
          "16"
        ],
        1,
        "counter",
        "Avance o contador de quatro bits."
      ],
      [
        "Divisor de frequência",
        "Contar ciclos permite produzir eventos mais lentos que o clock.",
        "Em 27 MHz, quantos ciclos duram 0,5 s?",
        [
          "13.500.000",
          "27.000",
          "54.000.000"
        ],
        0,
        "blink",
        "Localize a comparação do contador."
      ],
      [
        "Blink na Tang 20K",
        "O contador conta 13.500.000 ciclos e inverte o LED a cada meio segundo.",
        "Quanto dura um ciclo completo ligado e desligado?",
        [
          "0,5 s",
          "1 s",
          "2 s"
        ],
        1,
        "blink",
        "Compile e teste o arquivo no GOWIN em SRAM."
      ],
      [
        "Contador de eventos",
        "Uma condição de habilitação permite atualizar um registrador apenas em eventos selecionados.",
        "Com enable em 0, o contador deve",
        [
          "Manter o valor",
          "Zerar sempre",
          "Incrementar"
        ],
        0,
        "counter",
        "Simule passos do contador habilitado."
      ]
    ]
  ],
  [
    "Entradas e estados",
    "⌘",
    "#ba9bff",
    "Botões, sincronização e máquinas de estados.",
    [
      [
        "Botão como entrada",
        "O botão S0 da Dock usa o pino T10. Verifique a polaridade no esquema da revisão.",
        "Qual pino é usado para S0?",
        [
          "H11",
          "T10",
          "L14"
        ],
        1,
        "button",
        "Use o botão virtual para observar a saída."
      ],
      [
        "Sincronizador",
        "Uma entrada assíncrona pode mudar perto da borda de clock. Dois registradores reduzem o risco de metastabilidade.",
        "Quantos estágios são comuns em um sincronizador simples?",
        [
          "1",
          "2",
          "8"
        ],
        1,
        "sync",
        "Identifique os dois registradores."
      ],
      [
        "Rebote mecânico",
        "Contatos de um botão podem oscilar durante a pressão. Um filtro temporal estabiliza a leitura.",
        "O que o debounce reduz?",
        [
          "Rebotes do contato",
          "A frequência do cristal",
          "A largura do vetor"
        ],
        0,
        "button",
        "Observe a entrada do botão e discuta o filtro necessário."
      ],
      [
        "Máquina de estados",
        "Uma máquina de estados guarda uma fase e decide a próxima a cada evento.",
        "Onde o estado atual fica armazenado?",
        [
          "Em um registrador",
          "Em um comentário",
          "No arquivo CST"
        ],
        0,
        "fsm",
        "Avance as fases do semáforo virtual."
      ],
      [
        "Reset síncrono",
        "Um reset síncrono altera o estado na borda de clock quando está ativo.",
        "Quando o reset síncrono é aplicado?",
        [
          "Na borda do clock",
          "Em qualquer instante",
          "Somente ao desligar"
        ],
        0,
        "sync",
        "Observe a condição de reset no bloco always."
      ]
    ]
  ],
  [
    "PWM e sinais",
    "∿",
    "#ff907d",
    "Controle de ciclo de trabalho e resolução.",
    [
      [
        "Ciclo de trabalho",
        "PWM alterna um sinal com uma fração de tempo em nível alto.",
        "Qual duty cycle corresponde a metade do período?",
        [
          "25%",
          "50%",
          "100%"
        ],
        1,
        "pwm",
        "Ajuste a porcentagem no simulador."
      ],
      [
        "Comparador digital",
        "Um comparador verifica se um contador é menor que um limite.",
        "Qual expressão é verdadeira quando count é menor que limit?",
        [
          "count < limit",
          "count == limit",
          "count > limit"
        ],
        0,
        "pwm",
        "Observe a comparação que gera PWM."
      ],
      [
        "Resolução PWM",
        "Com N bits, um contador tem 2 elevado a N estados.",
        "Quantos estados tem um contador de 8 bits?",
        [
          "8",
          "128",
          "256"
        ],
        2,
        "pwm",
        "Relacione a resolução ao período."
      ],
      [
        "Brilho aparente",
        "O brilho percebido de um LED pode variar com o duty cycle de um PWM rápido.",
        "Qual duty tende a produzir mais brilho?",
        [
          "10%",
          "80%",
          "0%"
        ],
        1,
        "pwm",
        "Compare dois valores de duty cycle."
      ],
      [
        "Frequência do PWM",
        "A frequência PWM é clock dividido pelo número de contagens por período.",
        "Com 27 MHz e 256 contagens, a frequência é aproximadamente",
        [
          "105,5 kHz",
          "27 Hz",
          "256 MHz"
        ],
        0,
        "pwm",
        "Calcule a frequência para oito bits."
      ]
    ]
  ],
  [
    "Comunicação serial",
    "⇄",
    "#63a8ff",
    "Bits em sequência, quadros e UART.",
    [
      [
        "Quadro UART",
        "Um quadro UART típico 8N1 tem start, oito bits de dados e stop.",
        "Quantos bits há no quadro 8N1?",
        [
          "8",
          "10",
          "11"
        ],
        1,
        "uart",
        "Envie um byte no simulador."
      ],
      [
        "Baud rate",
        "Em UART binária simples, o baud rate indica símbolos por segundo.",
        "A 9600 baud, quanto dura aproximadamente um bit?",
        [
          "104 µs",
          "1 s",
          "9600 ms"
        ],
        0,
        "uart",
        "Observe a duração dos bits."
      ],
      [
        "Registrador de deslocamento",
        "A cada borda, um registrador pode deslocar seus bits e inserir um novo bit.",
        "Qual operação desloca bits à direita em Verilog?",
        [
          ">>",
          "<<",
          "=="
        ],
        0,
        "counter",
        "Identifique o deslocamento no código."
      ],
      [
        "Transmissor serial",
        "Um transmissor precisa contar os bits e manter cada um pelo tempo correto.",
        "Qual nível inicia um quadro UART convencional?",
        [
          "Alto",
          "Baixo",
          "Alta impedância"
        ],
        1,
        "uart",
        "Observe start, dados e stop."
      ],
      [
        "Recepção serial",
        "Um receptor assíncrono costuma amostrar perto do centro de cada bit.",
        "Por que amostrar no centro?",
        [
          "Para reduzir erros nas transições",
          "Para aumentar o clock físico",
          "Para eliminar o stop"
        ],
        0,
        "uart",
        "Use a visualização do quadro para localizar o centro."
      ]
    ]
  ],
  [
    "Memória e recursos",
    "▤",
    "#55e2c1",
    "Registradores, ROM e memória interna.",
    [
      [
        "Registradores",
        "Registradores guardam bits sincronizados com o clock.",
        "Um registrador de 16 bits guarda quantos bits?",
        [
          "2",
          "16",
          "256"
        ],
        1,
        "counter",
        "Observe a declaração do registrador."
      ],
      [
        "ROM simples",
        "Uma ROM associa endereços a valores constantes.",
        "Uma ROM de 4 endereços precisa de quantos bits de endereço?",
        [
          "2",
          "4",
          "8"
        ],
        0,
        "rom",
        "Explore o endereço da ROM virtual."
      ],
      [
        "RAM síncrona",
        "Uma RAM síncrona pode escrever dados na borda do clock quando write enable está ativo.",
        "Qual sinal autoriza a escrita?",
        [
          "Write enable",
          "Clock sozinho",
          "Output"
        ],
        0,
        "sync",
        "Identifique a condição de escrita."
      ],
      [
        "Memória de bloco",
        "FPGAs possuem blocos de memória dedicados. A inferência depende do padrão de código e do dispositivo.",
        "Onde conferir o uso de memória?",
        [
          "Relatório de síntese",
          "Apenas no nome do arquivo",
          "No navegador"
        ],
        0,
        "rom",
        "Compare a ROM pequena com uma memória maior."
      ],
      [
        "Inicialização",
        "A inicialização de registradores e memórias depende do suporte da ferramenta e da FPGA.",
        "Qual é uma forma explícita de reiniciar estado durante operação?",
        [
          "Reset",
          "Comentário",
          "Nome do módulo"
        ],
        0,
        "sync",
        "Identifique o caminho de reset."
      ]
    ]
  ],
  [
    "Projeto integrador",
    "◇",
    "#ffc66e",
    "Planeje, valide e publique seus circuitos.",
    [
      [
        "Planejar entradas e saídas",
        "Defina a interface e confira a pinagem antes de compilar.",
        "Qual arquivo associa portas a pinos no GOWIN?",
        [
          ".cst",
          ".v",
          ".txt"
        ],
        0,
        "button",
        "Planeje clock H11 e LED L14."
      ],
      [
        "Escrever a lógica",
        "Divida o circuito em módulos e descreva comportamento e temporização.",
        "Qual bloco reage à borda de clock?",
        [
          "always @(posedge clk)",
          "assign",
          "module sozinho"
        ],
        0,
        "hier",
        "Revise a hierarquia do circuito."
      ],
      [
        "Validar no simulador",
        "A simulação permite verificar sinais antes da síntese. Teste casos extremos.",
        "O que um testbench fornece?",
        [
          "Estímulos e verificações",
          "Pinos físicos novos",
          "Uma licença"
        ],
        0,
        "xor",
        "Teste as combinações de entrada."
      ],
      [
        "Gerar o bitstream",
        "No GOWIN, síntese e Place & Route produzem o arquivo .fs para a FPGA.",
        "Qual etapa posiciona e roteia o circuito?",
        [
          "Place & Route",
          "Editor de texto",
          "Monitor serial"
        ],
        0,
        "blink",
        "Exporte o projeto e compile no GOWIN."
      ],
      [
        "Testar em SRAM",
        "SRAM Program carrega o circuito temporariamente. A Flash exige uma operação separada.",
        "O que acontece ao desligar a alimentação?",
        [
          "A configuração SRAM se perde",
          "A Flash é apagada",
          "O código vira C++"
        ],
        0,
        "blink",
        "Use USB Debugger A e teste o bitstream em SRAM."
      ]
    ]
  ]
];

