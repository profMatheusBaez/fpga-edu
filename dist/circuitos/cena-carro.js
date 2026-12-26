// Cena "a luz de dentro do carro" (porta OR). A versão principal é o interior em 3D (carro3d.js).
// Aqui ficam a moldura do 3D, os ícones do passo do zoom e a versão desenhada, que só aparece em aparelho sem 3D: rua à noite, portas que giram na dobradiça e energia indo até a luz.
// O desenho sai de cenaCarro(); ligarCarro() dá vida: demonstra sozinha até o aluno tocar numa porta, depois é ele quem abre e fecha.
import { COR } from './arte.js';

// ---------- porta em perspectiva ----------
// A porta gira na borda da frente (hx) e a outra borda vem na direção de quem olha.
const ABERTA = 68 * Math.PI / 180, OLHO = 620, HORIZONTE = 170;
const PORTAS = {
  tras: { hx: 446, chapa: [[318, 292], [318, 188], [372, 114], [446, 114], [446, 292]], vidro: [[334, 188], [380, 124], [436, 124], [436, 188]], puxador: [[332, 214], [362, 214], [362, 222], [332, 222]], friso: [[318, 262], [446, 262]], livre: [[318, 188], [318, 292]] },
  frente: { hx: 614, chapa: [[454, 292], [454, 114], [540, 114], [614, 188], [614, 292]], vidro: [[464, 188], [464, 124], [536, 124], [600, 188]], puxador: [[468, 214], [498, 214], [498, 222], [468, 222]], friso: [[454, 262], [614, 262]], livre: [[454, 114], [454, 292]] },
};
function girar(hx, a) {
  const s = Math.sin(a), c = Math.cos(a);
  return ([x, y]) => { const u = hx - x, p = OLHO / (OLHO - u * s); return [hx - u * c * p, HORIZONTE + (y - HORIZONTE) * p]; };
}
const linha = pts => 'M' + pts.map(p => p.map(n => n.toFixed(1)).join(',')).join(' L');
// caminhos da porta com abertura t (0 = fechada, 1 = aberta)
export function caminhosPorta(nome, t) {
  const p = PORTAS[nome], a = ABERTA * t, g = girar(p.hx, a), livre = p.livre.map(g), esp = 11 * Math.sin(a);
  return {
    chapa: linha(p.chapa.map(g)) + 'Z' + linha(p.vidro.map(g)) + 'Z', // com o buraco da janela
    vidro: linha(p.vidro.map(g)) + 'Z', puxador: linha(p.puxador.map(g)) + 'Z', friso: linha(p.friso.map(g)),
    borda: linha([...livre, ...livre.map(([x, y]) => [x - esp, y - esp * 0.35]).reverse()]) + 'Z',
  };
}
const desenhoPorta = (nome, t, rotulo) => {
  const c = caminhosPorta(nome, t);
  return `<g class="cporta" data-porta="${nome}" role="button" tabindex="0" aria-label="${rotulo}" aria-pressed="${t > 0}">
<path data-c="borda" d="${c.borda}" fill="#163a72"/><path data-c="chapa" d="${c.chapa}" fill="url(#carLata)" fill-rule="evenodd" stroke="#1a4fa3" stroke-width="3" stroke-linejoin="round"/>
<path data-c="vidro" d="${c.vidro}" class="cvidro" stroke="#1a4fa3" stroke-width="2" stroke-linejoin="round"/>
<path data-c="friso" d="${c.friso}" stroke="#1a4fa3" stroke-width="3" fill="none"/><path data-c="puxador" d="${c.puxador}" fill="#dce8f5" stroke="#1a4fa3" stroke-width="2" stroke-linejoin="round"/></g>`;
};

// ---------- peças do cenário ----------
const banco = (x, larg = 58) => `<path d="M${x},292 V214 q0,-14 14,-14 h12 q12,0 12,14 V250 h${larg - 24} q12,0 12,12 V292Z" fill="#8d6e5a"/><rect x="${x + 5}" y="180" width="26" height="26" rx="9" fill="#a5836c"/>`;
const cachorro = `<g transform="translate(356,212) scale(1.02)"><path class="crabo" d="M-18,20 q-16,-6 -14,-22" stroke="#c98a4b" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M-20,40 q-4,-44 18,-46 q24,2 20,46z" fill="#d99a58"/><path d="M-4,40 q-2,-24 6,-26 q10,2 8,26z" fill="#f6dfc0"/>
<circle cx="2" cy="-24" r="21" fill="#d99a58"/><path d="M-17,-36 q-13,6 -8,28 q12,-2 13,-18z M19,-38 q14,4 11,27 q-12,0 -15,-17z" fill="#a9683a"/><ellipse cx="6" cy="-15" rx="12" ry="9" fill="#f6dfc0"/><ellipse cx="8" cy="-20" rx="5" ry="3.5" fill="#3a2a22"/><g class="cpisca"><circle cx="-4" cy="-28" r="3" fill="#2b2220"/><circle cx="14" cy="-28" r="3" fill="#2b2220"/></g><path d="M8,-12 q0,9 5,9 q5,0 3,-9z" fill="#ef6f7c"/></g>`;
const bit = (x, y, alvo, rotulo = '') => `<g transform="translate(${x},${y})">${[0, 1].map(v => `<g class="cse-${alvo}${v}">${v ? '<rect x="-31" y="-31" width="62" height="62" rx="18" fill="#ffb84d" opacity=".35"/>' : ''}<rect x="-24" y="-24" width="48" height="48" rx="13" fill="${v ? COR.um : COR.zero}" stroke="#fff" stroke-width="3"/><text y="11" text-anchor="middle" style="font:900 31px var(--ui);fill:#fff">${v}</text></g>`).join('')}
${rotulo}</g>`;
const rotuloLado = (lado, nome, alvo, est) => { const x = lado === 'e' ? -40 : 40, anc = lado === 'e' ? 'end' : 'start'; return `<text x="${x}" y="-3" text-anchor="${anc}" class="crot">${nome}</text>${est.map((s, v) => `<text x="${x}" y="19" text-anchor="${anc}" class="crot2 cse-${alvo}${v}">${s}</text>`).join('')}`; };
const rotuloBaixo = (nome, alvo, est) => `<text y="48" text-anchor="middle" class="crot">${nome}</text>${est.map((s, v) => `<text y="69" text-anchor="middle" class="crot2 cse-${alvo}${v}">${s}</text>`).join('')}`;
// fio da porta até a luz: apagado é cinza-azulado; ligado, as bolinhas de energia correm por ele
const fio = (d, alvo) => `<path d="${d}" stroke="#4f6596" stroke-width="7" fill="none" stroke-linecap="round"/><g class="cse-${alvo}1"><path d="${d}" stroke="${COR.um}" stroke-width="7" fill="none" stroke-linecap="round"/><path d="${d}" class="cenergia" stroke="#fff3b0" stroke-width="7" fill="none" stroke-linecap="round"/></g>`;

const casinha = (x, l, h, t, janelas) => `<path d="M${x},318 V${318 - h} L${x + l / 2},${318 - h - t} L${x + l},${318 - h} V318Z" fill="#24335c"/>${janelas.map(([jx, jy]) => `<rect x="${x + jx}" y="${318 - h + jy}" width="22" height="24" rx="3" fill="#e9b85c" opacity=".7"/>`).join('')}`;

const carroceria = `<ellipse cx="452" cy="334" rx="352" ry="13" fill="#0d1526" opacity=".6"/>
<path d="M126,292 Q114,292 114,276 V230 Q114,204 144,200 L262,190 L336,112 Q346,102 362,102 H548 Q564,102 576,112 L654,188 L754,202 Q794,210 796,244 V276 Q796,292 782,292Z" fill="url(#carLata)" stroke="#1a4fa3" stroke-width="3"/>
<path d="M274,190 L342,118 Q346,114 352,114 H360 L306,190Z" class="cvidro"/><path d="M566,114 L640,188 H626 L556,114Z" class="cvidro"/>
<path d="M150,212 H300 M628,212 H752" stroke="#8fc0ff" stroke-width="4" stroke-linecap="round" opacity=".55"/>`;
const interior = `<path d="M318,292 V188 L372,114 H540 L614,188 V292Z" fill="#c9b8a2"/><path d="M318,280 H614 V292 H318Z" fill="#6e5a4c"/>
${banco(338, 80)}${cachorro}${banco(470)}<path d="M614,204 h-26 q-10,0 -10,12 v14 h36z" fill="#54463e"/><path d="M580,222 L560,206" stroke="#54463e" stroke-width="6"/><ellipse cx="558" cy="208" rx="6" ry="20" fill="none" stroke="#3a302b" stroke-width="6" transform="rotate(-24 558 208)"/>
<path d="M318,292 V188 L372,114 H540 L614,188 V292Z" fill="url(#carDentro)" class="cluz" style="--o:1"/><path d="M318,292 V188 L372,114 H540 L614,188 V292Z" fill="#0c1734" class="cescuro"/>
<rect x="444" y="112" width="12" height="180" fill="#1f5bb8"/>`;
const roda = x => `<circle cx="${x}" cy="294" r="47" fill="#142544"/><circle cx="${x}" cy="294" r="39" fill="#1b2431"/><circle cx="${x}" cy="294" r="21" fill="#c9d3de"/>${[0, 72, 144, 216, 288].map(a => `<path d="M${x},294 v-17" stroke="#7d8b9b" stroke-width="5" transform="rotate(${a} ${x} 294)"/>`).join('')}<circle cx="${x}" cy="294" r="6" fill="#5d6b79"/>`;
const carro = (f, t) => `<ellipse cx="450" cy="170" rx="330" ry="170" fill="url(#carHalo)" class="cluz" style="--o:1"/>${carroceria}${interior}
<g class="cse-tras1"><path d="M322,292 H384 L404,350 H262Z" fill="url(#carChao)"/></g><g class="cse-frente1"><path d="M458,292 H532 L556,350 H398Z" fill="url(#carChao)"/></g>
<rect x="772" y="222" width="22" height="22" rx="8" fill="#f3efd2"/><rect x="115" y="222" width="15" height="24" rx="6" fill="#d9434f"/><rect x="104" y="268" width="50" height="14" rx="7" fill="#b9c6d6"/><rect x="756" y="268" width="50" height="14" rx="7" fill="#b9c6d6"/>
${roda(232)}${roda(682)}
${desenhoPorta('tras', t, 'porta de trás')}${desenhoPorta('frente', f, 'porta da frente')}
<g transform="translate(450,116)"><circle r="46" fill="url(#carLamp)" class="cluz" style="--o:1"/><rect x="-22" y="-9" width="44" height="10" rx="5" fill="#eef3f8" stroke="#1a4fa3" stroke-width="2"/><path d="M-16,1 h32 q-2,13 -16,13 q-14,0 -16,-13z" fill="#93a3b5"/><path d="M-16,1 h32 q-2,13 -16,13 q-14,0 -16,-13z" fill="#fff0a0" class="cluz" style="--o:1"/></g>`;
const defs = `<defs><linearGradient id="carCeu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#121c3d"/><stop offset="1" stop-color="#34487e"/></linearGradient><linearGradient id="carLata" gradientUnits="userSpaceOnUse" x1="0" y1="100" x2="0" y2="300"><stop offset="0" stop-color="#4f9bff"/><stop offset=".5" stop-color="#2f80ed"/><stop offset="1" stop-color="#1f63c4"/></linearGradient>
<radialGradient id="carHalo"><stop offset="0" stop-color="#ffd86b" stop-opacity=".5"/><stop offset="1" stop-color="#ffd86b" stop-opacity="0"/></radialGradient><radialGradient id="carLamp"><stop offset="0" stop-color="#fff6c4"/><stop offset=".35" stop-color="#ffd83d" stop-opacity=".75"/><stop offset="1" stop-color="#ffd83d" stop-opacity="0"/></radialGradient>
<radialGradient id="carDentro" gradientUnits="userSpaceOnUse" cx="450" cy="118" r="190"><stop offset="0" stop-color="#fff3a8" stop-opacity=".95"/><stop offset=".45" stop-color="#ffe07a" stop-opacity=".5"/><stop offset="1" stop-color="#ffd05a" stop-opacity=".12"/></radialGradient><linearGradient id="carChao" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe08a" stop-opacity=".85"/><stop offset="1" stop-color="#ffe08a" stop-opacity="0"/></linearGradient></defs>`;
const estrelas = pts => pts.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i % 3 ? 2 : 3}" fill="#fff" class="cestrela" style="animation-delay:${-i * 0.7}s"/>`).join('');
const mao = `<g class="cmao" style="opacity:0"><circle r="24" class="cmao-anel"/><path class="cmao-pele" d="M-9,2 q0,-10 9,-10 q9,0 9,10 V34 q3,-6 11,-5 q8,1 8,9 q3,-4 10,-3 q7,2 7,9 q4,-3 9,0 q6,3 5,11 V70 q0,24 -24,28 H12 q-14,0 -22,-13 L-28,58 q-5,-9 2,-13 q7,-4 13,3 L-9,53Z"/></g>`;
const lua = (x, y) => `<path d="M${x},${y} a27,27 0 1 0 24,40 a22,22 0 1 1 -24,-40z" fill="#f4f1c9"/>`;
const parado = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

// cena larga (PC): 900 x 380
export function cenaCarro() {
  const f = parado() ? 1 : 0;
  const tras = bit(292, 46, 'tras', rotuloLado('e', 'porta de trás', 'tras', ['fechada', 'aberta']));
  const frente = bit(608, 46, 'frente', rotuloLado('d', 'porta da frente', 'frente', ['fechada', 'aberta']));
  const luz = bit(450, 46, 'luz');
  return `${defs}<g class="ccarro${f ? ' ab-frente ab-luz' : ''}"><rect width="900" height="380" fill="url(#carCeu)"/>${estrelas([[60, 120], [120, 40], [215, 110], [700, 120], [860, 60], [780, 100], [36, 30], [650, 16], [380, 12], [520, 14]])}${lua(842, 84)}
${casinha(16, 96, 80, 40, [[16, 18], [56, 18]])}${casinha(132, 84, 58, 34, [[30, 16]])}${casinha(700, 92, 74, 38, [[18, 18], [54, 18]])}${casinha(806, 84, 52, 32, [[30, 14]])}
<rect y="312" width="900" height="10" fill="#5a688a"/><rect y="320" width="900" height="60" fill="#2c3750"/>${[0, 1, 2, 3, 4].map(k => `<rect x="${30 + k * 150}" y="361" width="80" height="6" rx="3" fill="#8794b3"/>`).join('')}
${carro(f, 0)}${fio('M320,46 H422', 'tras')}${fio('M580,46 H478', 'frente')}${tras}${frente}${luz}
<g>${['apagada', 'acesa'].map((s, v) => `<text x="450" y="92" text-anchor="middle" class="crot cse-luz${v}">luz ${s}</text>`).join('')}</g>${mao}</g>`;
}
// cena em pé (celular): 460 x 450
export function cenaCarroCel() {
  const f = parado() ? 1 : 0;
  const um = (x, nome, alvo, est) => bit(x, 52, alvo, rotuloBaixo(nome, alvo, est));
  const bits = um(80, 'porta de trás', 'tras', ['fechada', 'aberta']) + um(230, 'luz', 'luz', ['apagada', 'acesa']) + um(380, 'porta da frente', 'frente', ['fechada', 'aberta']);
  return `${defs}<clipPath id="carCel"><rect x="3" y="3" width="454" height="448" rx="21"/></clipPath><g clip-path="url(#carCel)"><g class="ccarro${f ? ' ab-frente ab-luz' : ''}"><rect width="460" height="452" fill="url(#carCeu)"/>${estrelas([[30, 150], [150, 20], [300, 24], [120, 160], [430, 140], [340, 170], [20, 30]])}
<g transform="translate(-62,118) scale(.65,.8)">${casinha(110, 110, 90, 40, [[20, 20], [66, 20]])}${casinha(690, 110, 78, 40, [[20, 20], [66, 20]])}</g>
<rect y="364" width="460" height="8" fill="#5a688a"/><rect y="370" width="460" height="82" fill="#2c3750"/>${[0, 1].map(k => `<rect x="${30 + k * 140}" y="430" width="80" height="6" rx="3" fill="#8794b3"/>`).join('')}
<g transform="translate(-62,158) scale(.645)">${carro(f, 0)}${mao}</g>${fio('M110,52 H202', 'tras')}${fio('M350,52 H258', 'frente')}${bits}</g></g>`;
}

// ---------- vida ----------
const ALVO_MAO = { tras: [350, 222], frente: [486, 222] };
export function ligarCarro(raiz, tocar) {
  const cena = raiz.querySelector('.ccarro'); if (!cena) return;
  const portas = {}, dedo = cena.querySelector('.cmao'), quieto = parado();
  cena.querySelectorAll('.cporta').forEach(g => { const n = g.dataset.porta, t = cena.classList.contains('ab-' + n) ? 1 : 0; portas[n] = { g, t, alvo: t, v: 0, partes: [...g.querySelectorAll('[data-c]')] }; });
  let rodando = false, antes = 0, demo = !quieto, luz = cena.classList.contains('ab-luz');
  const pintar = p => { const c = caminhosPorta(p.g.dataset.porta, p.t); p.partes.forEach(e => e.setAttribute('d', c[e.dataset.c])); };
  function sinais(som) {
    // como no carro de verdade: a luz acende assim que a porta desencosta
    Object.entries(portas).forEach(([n, p]) => cena.classList.toggle('ab-' + n, p.t > 0.12));
    const acesa = Object.values(portas).some(p => p.t > 0.12);
    if (acesa !== luz) { luz = acesa; cena.classList.toggle('ab-luz', luz); if (som) tocar(luz ? 'liga' : 'desliga'); }
  }
  function quadro(agora) {
    if (!cena.isConnected) return;
    const dt = Math.min((agora - antes) / 1000, 0.032); antes = agora;
    let mexe = false;
    Object.values(portas).forEach(p => {
      if (p.t === p.alvo && !p.v) return;
      p.v += ((p.alvo - p.t) * 70 - p.v * 12) * dt; p.t += p.v * dt;
      if (p.t < 0) { p.t = 0; p.v = 0; } // bateu no batente
      if (Math.abs(p.alvo - p.t) < 0.002 && Math.abs(p.v) < 0.02) { p.t = p.alvo; p.v = 0; } else mexe = true;
      pintar(p);
    });
    sinais(!demo);
    if (mexe) requestAnimationFrame(quadro); else rodando = false;
  }
  function mover(nome, abre) {
    const p = portas[nome]; p.alvo = abre ? 1 : 0; p.g.setAttribute('aria-pressed', String(abre));
    if (quieto) { p.t = p.alvo; pintar(p); sinais(true); return; }
    if (!rodando) { rodando = true; antes = performance.now(); requestAnimationFrame(quadro); }
  }
  const pegar = nome => { demo = false; dedo.style.opacity = 0; tocar('tecla'); mover(nome, !portas[nome].alvo); };
  Object.entries(portas).forEach(([n, p]) => {
    p.g.addEventListener('click', () => pegar(n));
    p.g.addEventListener('keydown', e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); pegar(n); } });
  });
  if (!demo) return;
  // demonstração: a mão abre uma porta de cada vez, até o aluno assumir
  const ir = n => { const [x, y] = ALVO_MAO[n]; dedo.style.transform = `translate(${x}px,${y}px)`; dedo.style.opacity = 1; };
  const aperta = () => { dedo.classList.remove('aperta'); void dedo.getBoundingClientRect(); dedo.classList.add('aperta'); };
  const passos = [[900, () => ir('frente')], [800, () => { aperta(); mover('frente', true); }], [500, () => { dedo.style.opacity = 0; }], [2100, () => mover('frente', false)], [1100, () => ir('tras')], [800, () => { aperta(); mover('tras', true); }], [500, () => { dedo.style.opacity = 0; }], [2100, () => mover('tras', false)]];
  let k = 0;
  const seguir = () => setTimeout(() => { if (!demo || !cena.isConnected) return; passos[k][1](); k = (k + 1) % passos.length; seguir(); }, passos[k][0]);
  seguir();
}

// ícones do passo do zoom: a mesma porta e a mesma luz, agora como entrada e saída da regra
export const iconePorta = v => `<g transform="scale(.8)">${v ? '<path d="M-6,-40 H34 V40 H-6Z" fill="#ffe9a8" stroke="#1a4fa3" stroke-width="3"/><path d="M34,-40 V40 L4,52 V-34Z" fill="#2f80ed" stroke="#1a4fa3" stroke-width="3" stroke-linejoin="round"/><path d="M29,-32 V-4 L9,0 V-26Z" fill="#cfe6ff"/><rect x="9" y="8" width="9" height="5" rx="2" fill="#fff"/>' : '<path d="M-34,40 V-6 L-10,-40 H34 V40Z" fill="#2f80ed" stroke="#1a4fa3" stroke-width="3" stroke-linejoin="round"/><path d="M-24,-6 L-5,-32 H26 V-6Z" fill="#6f93c4"/><rect x="-26" y="6" width="17" height="6" rx="3" fill="#fff"/>'}</g>`;
export const iconeLuz = v => `${v ? '<circle r="62" fill="#ffd83d" opacity=".3"/><path d="M0,0 L-58,72 H58Z" fill="#ffe680" opacity=".6"/>' : ''}<rect x="-42" y="-20" width="84" height="18" rx="9" fill="#eef3f8" stroke="#8a96a3" stroke-width="3"/><path d="M-31,-2 h62 q-4,26 -31,26 q-27,0 -31,-26z" fill="${v ? '#ffd83d' : '#c9d3de'}" stroke="${v ? '#d9a400' : '#8a96a3'}" stroke-width="3"/>`;

// ---------- moldura das cenas em 3D ----------
const MAO_PELE = 'M-9,2 q0,-10 9,-10 q9,0 9,10 V34 q3,-6 11,-5 q8,1 8,9 q3,-4 10,-3 q7,2 7,9 q4,-3 9,0 q6,3 5,11 V70 q0,24 -24,28 H12 q-14,0 -22,-13 L-28,58 q-5,-9 2,-13 q7,-4 13,3 L-9,53Z';
// entradas: [nome, rótulo, em 0, em 1], na ordem em que aparecem na cena; a saída fica no meio
const CARRO = { alt: 'Interior de um carro à noite, com a porta da frente, a porta de trás e a luz do teto', entradas: [['tras', 'porta de trás', 'fechada', 'aberta'], ['frente', 'porta da frente', 'fechada', 'aberta']], saida: ['luz', 'luz', 'apagada', 'acesa'] };
export const CAMPAINHA = { alt: 'Casa aberta na frente, com um visitante em cada porta e uma campainha só na sala', cls: 'c3casa', entradas: [['frente', '<span class="c3longo">botão da </span>frente', 'solto', 'pressionado'], ['fundos', '<span class="c3longo">botão dos </span>fundos', 'solto', 'pressionado']], saida: ['sino', 'campainha', 'quieta', 'tocando'] };
export function moldura3D(legenda, i, n, { alt, cls = '', entradas, saida } = CARRO) {
  const miolo = ([nome, rot, zero, um]) => `<span class="c3n"><b class="cse-${nome}0" style="background:${COR.zero}">0</b><b class="cse-${nome}1" style="background:${COR.um}">1</b></span><span class="c3r">${rot}<small><i class="cse-${nome}0">${zero}</i><i class="cse-${nome}1">${um}</i></small></span>`;
  const bt = e => `<button type="button" class="c3bit" data-porta="${e[0]}" aria-pressed="false">${miolo(e)}</button>`, fio3 = e => `<span class="c3fio"><i class="cse-${e[0]}1"></i></span>`, [a, b] = entradas;
  return `<div class="c3d ${cls}"><div class="c3tela"><div class="c3cena zcena"><canvas role="img" aria-label="${alt}"></canvas>
<svg class="c3mao" viewBox="-40 -20 110 124" aria-hidden="true"><circle r="17" class="cmao-anel"/><path class="cmao-pele" d="${MAO_PELE}"/></svg></div>
<div class="c3placar">${bt(a)}${fio3(a)}<div class="c3bit">${miolo(saida)}</div>${fio3(b)}${bt(b)}</div>
${n > 1 ? `<span class="c3passo">passo ${i + 1} de ${n}</span>` : ''}</div><p class="c3leg">${legenda}</p></div>`;
}
