// Exportação para a Tang Primer 20K + Dock (GW2A-LV18PG256C8/I7) no GOWIN FPGA Designer.
// Pinos usados: apenas os confirmados na placa do professor (clock 27 MHz em H11, LED em L14).
import { paraVerilog, chaves, luzes, memorias } from './motor.js';

export const PLACA = {
  nome: 'Tang Primer 20K + Dock',
  dispositivo: 'GW2A-18C',
  part: 'GW2A-LV18PG256C8/I7',
  clock: { pino: 'H11', hz: 27000000 },
  led: { pino: 'L14' },
};

// Diz se o circuito pode ir para a placa e, se não puder, por quê.
export function motivoNaoExporta(circuito) {
  if (chaves(circuito).length) return 'Este circuito usa chaves, e os pinos das chaves da Dock ainda não foram conferidos. Por enquanto só exportamos circuitos sem chaves.';
  if (luzes(circuito).length !== 1) return 'Para a placa, o circuito precisa ter exatamente uma luz (ela vira o LED da Dock).';
  return null;
}

// Gera os arquivos do projeto. pulsosPorSegundo define a velocidade do clock lento.
export function projetoGowin(circuito, { nome = 'oficina', pulsosPorSegundo = 2 } = {}) {
  const motivo = motivoNaoExporta(circuito);
  if (motivo) throw new Error(motivo);
  const temMemoria = memorias(circuito).length > 0;
  const meio = Math.round(PLACA.clock.hz / pulsosPorSegundo / 2) - 1;
  const bits = Math.max(1, Math.ceil(Math.log2(meio + 1)));
  const aluno = paraVerilog(circuito, 'meu_circuito');

  const top = [
    '// Projeto gerado pela Oficina de circuitos do FPGA EDU',
    '// Placa: ' + PLACA.nome + ' (' + PLACA.part + ')',
    '',
    aluno,
    '',
    'module top (',
    '    input  wire clk,   // cristal de 27 MHz no pino ' + PLACA.clock.pino,
    '    output wire led    // LED da Dock no pino ' + PLACA.led.pino,
    ');',
    ...(temMemoria ? [
      '    // 27 milhões de pulsos por segundo é rápido demais para o olho.',
      '    // Este contador cria um clock lento: ' + pulsosPorSegundo + ' pulsos por segundo.',
      '    reg [' + (bits - 1) + ':0] contador = 0;',
      "    reg clock_lento = 1'b0;",
      '    always @(posedge clk) begin',
      "        if (contador == " + bits + "'d" + meio + ') begin',
      '            contador <= 0;',
      '            clock_lento <= ~clock_lento;',
      '        end else begin',
      "            contador <= contador + 1'b1;",
      '        end',
      '    end',
      '',
      '    meu_circuito circuito (.clk(clock_lento), .luz(led));',
    ] : [
      '    meu_circuito circuito (.luz(led));',
    ]),
    'endmodule',
    '',
  ].join('\n');

  const cst = [
    'IO_LOC "clk" ' + PLACA.clock.pino + ';',
    'IO_PORT "clk" IO_TYPE=LVCMOS33;',
    'IO_LOC "led" ' + PLACA.led.pino + ';',
    'IO_PORT "led" IO_TYPE=LVCMOS33;',
    '',
  ].join('\n');

  const sdc = 'create_clock -name clk -period 37.037 -waveform {0 18.518} [get_ports {clk}]\n';

  const gprj = `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE gowin-fpga-project>
<Project>
    <Version>5</Version>
    <Template>FPGA</Template>
    <Device name="${PLACA.dispositivo}" pn="${PLACA.part}" device_version="C">gw2a18c-011</Device>
    <FileList>
        <File path="${nome}.v" type="file.verilog" enable="1"/>
        <File path="${nome}.cst" type="file.cst" enable="1"/>
        <File path="${nome}.sdc" type="file.sdc" enable="1"/>
    </FileList>
</Project>
`;

  const leia = `# ${nome} — projeto da Oficina de circuitos

1. Extraia todos os arquivos numa pasta sem acentos no caminho.
2. Abra ${nome}.gprj no GOWIN FPGA Designer.
3. Em Project > Configuration > Synthesize, confira se o módulo top é "top".
4. Rode Synthesize e Place & Route (ou Run All).
5. No Programmer: cabo USB Debugger A com ftd2xx, Scan Device, escolha GW2A-18C,
   operação SRAM Program e o arquivo impl/pnr/${nome}.fs.

SRAM é temporário: ao desligar a placa, o circuito some. Nada é gravado na Flash.

Pinos: clock 27 MHz em ${PLACA.clock.pino}, LED em ${PLACA.led.pino}.
Se o LED acender quando a luz da Oficina estiver apagada, o LED da Dock acende com 0.
Nesse caso troque, no módulo top, ".luz(led)" por um fio invertido: crie
"wire luz; assign led = ~luz;" e use ".luz(luz)".
`;

  return {
    [nome + '.v']: top,
    [nome + '.cst']: cst,
    [nome + '.sdc']: sdc,
    [nome + '.gprj']: gprj,
    'build.tcl': 'open_project ' + nome + '.gprj\nrun all\n',
    'LEIA-ME.txt': leia,
  };
}

// ZIP sem compressão (método "store"), suficiente para poucos arquivos de texto.
const tabelaCrc = (() => {
  const t = new Uint32Array(256);
  for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; }
  return t;
})();
export function crc32(bytes) {
  let c = 0xffffffff;
  for (const b of bytes) c = tabelaCrc[(c ^ b) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

export function zip(arquivos, pasta = '') {
  const enc = new TextEncoder(), partes = [], central = [];
  let offset = 0;
  for (const [nome, texto] of Object.entries(arquivos)) {
    const n = enc.encode(pasta + nome), d = enc.encode(texto), crc = crc32(d);
    const local = new DataView(new ArrayBuffer(30));
    local.setUint32(0, 0x04034b50, true); local.setUint16(4, 20, true); local.setUint16(6, 0x0800, true);
    local.setUint32(14, crc, true); local.setUint32(18, d.length, true); local.setUint32(22, d.length, true);
    local.setUint16(26, n.length, true);
    partes.push(new Uint8Array(local.buffer), n, d);
    const cen = new DataView(new ArrayBuffer(46));
    cen.setUint32(0, 0x02014b50, true); cen.setUint16(4, 20, true); cen.setUint16(6, 20, true); cen.setUint16(8, 0x0800, true);
    cen.setUint32(16, crc, true); cen.setUint32(20, d.length, true); cen.setUint32(24, d.length, true);
    cen.setUint16(28, n.length, true); cen.setUint32(42, offset, true);
    central.push(new Uint8Array(cen.buffer), n);
    offset += 30 + n.length + d.length;
  }
  const tamCentral = central.reduce((s, a) => s + a.length, 0);
  const fim = new DataView(new ArrayBuffer(22));
  fim.setUint32(0, 0x06054b50, true);
  fim.setUint16(8, Object.keys(arquivos).length, true); fim.setUint16(10, Object.keys(arquivos).length, true);
  fim.setUint32(12, tamCentral, true); fim.setUint32(16, offset, true);
  const tudo = [...partes, ...central, new Uint8Array(fim.buffer)];
  const out = new Uint8Array(tudo.reduce((s, a) => s + a.length, 0));
  let p = 0; for (const a of tudo) { out.set(a, p); p += a.length; }
  return out;
}
