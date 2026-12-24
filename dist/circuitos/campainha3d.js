// A campainha das duas portas em 3D (porta OR): uma casa aberta na frente, como casinha de boneca.
// Cada porta tem um botão e um visitante. Quem aperta manda energia pelo fio até a peça OR, e a única campainha toca.
import * as T from './lib/three.module.min.js';
import { V, rnd, tela, granulado, arredondada, tubo } from './formas3d.js';

const LADOS = { frente: -1, fundos: 1 }, ENERGIA = '#ff8a00', PARADO = '#3d6fd0';
const ceu = (g, W, H) => { const f = g.createLinearGradient(0, 0, 0, H); f.addColorStop(0, '#3f9be8'); f.addColorStop(0.36, '#9ed6fb'); f.addColorStop(0.5, '#eaf7ff'); f.addColorStop(1, '#eaf7ff'); g.fillStyle = f; g.fillRect(0, 0, W, H); };
const tabuas = (cor, risco, n) => (g, W, H) => { granulado(cor, 0.05)(g, W, H); g.fillStyle = risco; for (let i = 0; i < n; i++) g.fillRect(0, i * H / n, W, Math.max(2, H / n * 0.07)); };
const assoalho = (g, W, H) => { const n = 8; for (let i = 0; i < n; i++) { g.fillStyle = ['#c98d56', '#bf824b', '#d09761', '#c58850'][i * 3 % 4]; g.fillRect(i * W / n, 0, W / n, H); g.fillStyle = 'rgba(80,40,10,.45)'; g.fillRect(i * W / n, 0, 2, H); g.fillRect(i * W / n, (i * 97) % H, W / n, 2); } };
const telhas = (g, W, H) => { g.fillStyle = '#8f3f2d'; g.fillRect(0, 0, W, H); const n = 4, w = W / n, h = H / n; for (let l = 0; l < n; l++) for (let c = -1; c <= n; c++) { const x = c * w + (l % 2 ? w / 2 : 0), y = l * h, f = g.createLinearGradient(0, y, 0, y + h); f.addColorStop(0, '#a84c36'); f.addColorStop(1, ['#d2694c', '#c95f43', '#da7355'][(c + l + 4) % 3]); g.fillStyle = f; g.beginPath(); g.roundRect(x + 2, y - h * 0.3, w - 4, h * 1.22, [0, 0, w * 0.42, w * 0.42]); g.fill(); } };
const placa = (txt, cor) => (g, W, H) => { g.fillStyle = cor; g.fillRect(0, 0, W, H); g.strokeStyle = '#fff'; g.lineWidth = H * 0.05; g.strokeRect(H * 0.09, H * 0.09, W - H * 0.18, H - H * 0.18); g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `900 ${H * 0.58}px Nunito, Inter, sans-serif`; g.fillText(txt, W / 2, H * 0.54); };

export function criarCampainha3D(canvas) {
  const render = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: 'low-power' });
  render.shadowMap.enabled = true; render.shadowMap.type = T.PCFSoftShadowMap; render.shadowMap.autoUpdate = false; render.shadowMap.needsUpdate = true;
  render.toneMapping = T.ACESFilmicToneMapping; render.toneMappingExposure = 1.12;
  const cena = new T.Scene(), cam = new T.PerspectiveCamera(30, 2.25, 0.5, 120); cena.fog = new T.Fog('#d9f0ff', 18, 62);
  const M = (cor, op = {}) => new T.MeshStandardMaterial({ color: cor, roughness: 0.8, ...op });
  const liso = cor => new T.MeshBasicMaterial({ color: cor });
  const add = (geo, mat, x = 0, y = 0, z = 0, pai = cena, sombra = true) => { const o = new T.Mesh(geo, mat); o.position.set(x, y, z); o.castShadow = sombra; o.receiveShadow = true; pai.add(o); return o; };
  const caixa = (w, h, p, mat, x, y, z, pai, sombra) => add(new T.BoxGeometry(w, h, p), mat, x, y, z, pai, sombra);
  const bola = (r, mat, x, y, z, e, pai) => { const o = add(new T.SphereGeometry(r, 28, 20), mat, x, y, z, pai); if (e) o.scale.set(...e); return o; };
  const m = {
    parede: M('#ffffff', { map: tela(256, 256, tabuas('#fbe9c6', 'rgba(150,110,60,.35)', 8), [1, 1]) }), dentro: M('#bfe3dd', { roughness: 0.95 }), branco: M('#ffffff', { roughness: 0.6 }), madeira: M('#9a6238'),
    telha: M('#ffffff', { map: tela(256, 256, telhas, [1, 1]), roughness: 0.75 }), latao: M('#f6b91f', { roughness: 0.25, metalness: 0.55, emissive: '#c98200', emissiveIntensity: 0.25 }), escuro: M('#2b3240', { roughness: 0.5 }), pedra: M('#d8d3c8', { roughness: 0.95 }), folha: M('#4da657', { roughness: 1 }), folha2: M('#6cbf5f', { roughness: 1 }), tronco: M('#7b5538', { roughness: 1 }),
    vidro: M('#bfe6ff', { roughness: 0.1, emissive: '#7cc4f2', emissiveIntensity: 0.25 }), sofa: M('#ee7a4b', { roughness: 0.9 }), pele: M('#f0bd93', { roughness: 0.7 }), pele2: M('#8d5a3a', { roughness: 0.7 }), preto: M('#1c1512', { roughness: 0.3 }), boca: M('#b5463f'),
  };

  // ---------- lá fora ----------
  cena.add(new T.Mesh(new T.SphereGeometry(80, 32, 20), new T.MeshBasicMaterial({ map: tela(16, 512, ceu), side: T.BackSide, fog: false, toneMapped: false })));
  const grama = add(new T.PlaneGeometry(140, 140), M('#ffffff', { map: tela(256, 256, granulado('#76c25a', 0.1), [50, 50]), roughness: 1 })); grama.rotation.x = -Math.PI / 2;
  [[-15, -26, 11, '#8fce7c'], [4, -34, 15, '#a4d98f'], [20, -27, 11, '#86c876']].forEach(([x, z, r, cor]) => { const o = bola(r, M(cor, { roughness: 1 }), x, -r * 0.62, z); o.castShadow = false; });
  const nuvem = new T.MeshBasicMaterial({ color: '#ffffff', fog: false, toneMapped: false }), nuvens = [[-13, 8.4, -30, 1.1], [12.5, 9.6, -32, 1.3], [-3, 11, -36, 1]].map(([x, y, z, s]) => { const g = new T.Group(); g.position.set(x, y, z); g.scale.setScalar(s); cena.add(g); [[0, 0, 1], [1.1, -0.15, 0.75], [-1.1, -0.2, 0.7], [0.45, 0.45, 0.75], [2, -0.35, 0.45], [-1.9, -0.35, 0.42]].forEach(([dx, dy, r]) => add(new T.SphereGeometry(r, 20, 14), nuvem, dx, dy, 0, g, false).receiveShadow = false); return g; });
  const arvore = (x, z, s) => { const g = new T.Group(); g.position.set(x, 0, z); g.scale.setScalar(s); cena.add(g); add(new T.CylinderGeometry(0.1, 0.16, 1.4, 10), m.tronco, 0, 0.7, 0, g); [[0, 1.95, 0, 0.78], [0.5, 1.6, 0.15, 0.52], [-0.5, 1.65, 0.1, 0.55]].forEach(([dx, y, dz, r], i) => add(new T.IcosahedronGeometry(r, 3), i ? m.folha2 : m.folha, dx, y, dz, g)); };
  arvore(5.6, -3, 1.25); arvore(-5.2, -9, 1.4); arvore(7.6, -6.5, 1.3); arvore(-9.6, -7, 1.3);
  // quintal dos fundos: cerca e varal. Rua da frente: calçada, asfalto e caixa de correio
  for (let i = 0; i < 16; i++) { const x = 4.05 + i * 0.27; add(arredondada(0.17, 0.95, 0.05, 0.02), m.branco, x, 0.47, -2.2); } [0.3, 0.7].forEach(y => caixa(4.5, 0.08, 0.04, m.branco, 6.1, y, -2.24));
  const rua = new T.Group(); rua.position.set(-6.3, 0, -8); cena.add(rua);
  caixa(3.4, 0.02, 40, M('#6b7280', { roughness: 1 }), -1.6, 0.01, 0, rua, false); caixa(0.9, 0.09, 40, m.pedra, 0.55, 0.045, 0, rua, false); for (let k = -6; k < 6; k++) caixa(0.13, 0.01, 1.4, m.branco, -1.6, 0.03, k * 3, rua, false);
  { const g = new T.Group(); g.position.set(-4.72, 0, -0.5); g.rotation.y = 0.5; cena.add(g); caixa(0.07, 0.8, 0.07, m.madeira, 0, 0.4, 0, g); const c = add(new T.CapsuleGeometry(0.13, 0.24, 6, 18), M('#e2467f', { roughness: 0.5 }), 0, 0.9, 0, g); c.rotation.z = Math.PI / 2; caixa(0.03, 0.17, 0.02, M('#ffcc13'), 0.15, 1.02, 0.13, g); }

  // ---------- casa ----------
  const X = 1.8, Z = 1, H = 2.5, L = 2.55, d = [Math.cos(Math.PI / 6), -0.5], P = [X + L * d[0], Z + L * d[1]], F = -1.7; // metade da abertura, frente, altura, comprimento da parede em ângulo
  caixa(2 * P[0], 0.1, 0.12, m.dentro, 0, 0.05, F); caixa(2 * P[0], H, 0.12, m.dentro, 0, H / 2, F - 0.06);
  const base = new T.Shape([[-X, Z], [X, Z], [P[0], P[1]], [P[0], F], [-P[0], F], [-P[0], P[1]]].map(([x, z]) => new T.Vector2(x, z)));
  const piso = add(new T.ExtrudeGeometry(base, { depth: 0.1, bevelEnabled: false }), [M('#ffffff', { map: tela(256, 256, assoalho, [0.6, 0.6]), roughness: 0.6, side: T.DoubleSide }), m.pedra]); piso.rotation.x = Math.PI / 2; piso.position.y = 0.1;
  const forro = add(new T.ShapeGeometry(base), M('#fff8ea', { side: T.DoubleSide }), 0, H, 0, cena, false); forro.rotation.x = Math.PI / 2;
  caixa(2 * X + 0.16, 0.2, 0.14, m.branco, 0, H - 0.08, Z); [-1, 1].forEach(l => caixa(0.15, H, 0.15, m.branco, l * X, H / 2, Z)); // moldura da parte aberta
  { // telhado de quatro águas acompanhando a planta
    const b = 0.32, y0 = H + 0.02, topo = 3.42, c = [[-X - 0.1, Z + b], [X + 0.1, Z + b], [P[0] + b, P[1] + b * 0.6], [P[0] + b, F - b], [-P[0] - b, F - b], [-P[0] - b, P[1] + b * 0.6]], cu = [[-1.5, -0.55], [1.5, -0.55]], pos = [], uv = [];
    const agua = (...pts) => { const a = V(...pts[0]), e = V(...pts[1]).sub(a).normalize(), n = e.clone().cross(V(...pts[2]).sub(a)).normalize(), s = n.clone().cross(e); for (let i = 1; i < pts.length - 1; i++) [pts[0], pts[i], pts[i + 1]].forEach(p => { const v = V(...p).sub(a); pos.push(...p); uv.push(v.dot(e) / 1.15, v.dot(s) / 1.15); }); };
    const B = i => [c[i][0], y0, c[i][1]], C = i => [cu[i][0], topo, cu[i][1]];
    agua(B(0), B(1), C(1), C(0)); agua(B(1), B(2), C(1)); agua(B(2), B(3), C(1)); agua(B(3), B(4), C(0), C(1)); agua(B(4), B(5), C(0)); agua(B(5), B(0), C(0));
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.computeVertexNormals(); add(g, m.telha).material.side = T.DoubleSide;
    const beira = new T.Shape(c.map(([x, z]) => new T.Vector2(x, z))), bg = add(new T.ExtrudeGeometry(beira, { depth: 0.13, bevelEnabled: false }), m.branco, 0, y0 + 0.02, 0); bg.rotation.x = Math.PI / 2;
    const cor = M('#b5553d'); add(tubo([C(0), C(1)].map(p => [p[0], p[1] + 0.01, p[2]]), 0.055), cor); [[0, 0], [1, 1], [2, 1], [5, 0]].forEach(([i, k]) => add(tubo([B(i), C(k)], 0.045), cor));
    caixa(0.42, 1, 0.42, M('#b9674f', { roughness: 1 }), -2.1, 3.12, -1.1); caixa(0.54, 0.12, 0.54, m.pedra, -2.1, 3.64, -1.1);
  }
  // paredes das portas, viradas cada uma para o seu lado. Na parede: x corre para fora da casa, z sai da parede
  const pontos = {}, placas = []; // as placas crescem no celular
  Object.entries(LADOS).forEach(([nome, l]) => {
    const cor = l < 0 ? '#2f80ed' : '#1a9a55', g = new T.Group(); g.position.set(l * X, 0, Z); g.rotation.y = l * Math.PI / 6; cena.add(g); const u = x => l * x;
    const par = add(new T.BoxGeometry(L, H, 0.12), m.parede, u(L / 2), H / 2, -0.06, g); par.castShadow = true; caixa(L, 0.22, 0.16, m.pedra, u(L / 2), 0.11, -0.05, g); caixa(0.12, H, 0.16, m.branco, u(L), H / 2, -0.05, g);
    // porta com batente, almofadas, vidro e maçaneta
    const x = 0.95; caixa(1.14, 2.16, 0.06, m.branco, u(x), 1.13, 0.02, g); const pm = M(cor, { roughness: 0.45 }); add(arredondada(0.94, 2.0, 0.06, 0.02), pm, u(x), 1.1, 0.05, g);
    [-0.21, 0.21].forEach(k => [[0.55, 0.62], [1.15, 0.38]].forEach(([y, h]) => add(arredondada(0.31, h, 0.03, 0.014), pm, u(x) + k, y, 0.085, g))); add(arredondada(0.74, 0.42, 0.02, 0.009), m.branco, u(x), 1.74, 0.08, g); [-0.17, 0.17].forEach(k => caixa(0.31, 0.33, 0.02, m.vidro, u(x) + k, 1.74, 0.085, g));
    add(new T.SphereGeometry(0.045, 20, 14), m.latao, u(x + 0.38), 1.0, 0.14, g); caixa(1.3, 0.08, 0.75, m.pedra, u(x), 0.04, 0.4, g); caixa(0.8, 0.025, 0.42, M(l < 0 ? '#8a5a35' : '#5c7a4a', { roughness: 1 }), u(x), 0.09, 0.42, g);
    // plaquinha com o nome da porta
    placas.push(add(arredondada(0.98, 0.27, 0.05, 0.02), M(cor), u(x), 2.12, 0.11, g)); const pl = new T.Mesh(new T.PlaneGeometry(0.94, 0.235), new T.MeshBasicMaterial({ map: tela(512, 128, placa(l < 0 ? 'FRENTE' : 'FUNDOS', cor)), toneMapped: false })); pl.position.set(u(x), 2.12, 0.137); g.add(pl); placas.push(pl);
    // botão da campainha
    const bx = 1.86, by = 1.22; add(arredondada(0.2, 0.3, 0.05, 0.022), m.branco, u(bx), by, 0.03, g); const mb = M(PARADO, { roughness: 0.35, emissive: PARADO, emissiveIntensity: 0.35 }), bt = add(new T.CylinderGeometry(0.062, 0.062, 0.06, 32), mb, u(bx), by, 0.07, g); bt.rotation.x = Math.PI / 2; const aro = add(new T.TorusGeometry(0.075, 0.01, 10, 36), m.escuro, u(bx), by, 0.056, g);
    g.updateWorldMatrix(true, true); const w = (a, b, c) => g.localToWorld(V(u(a), b, c));
    pontos[nome] = { g, w, mb, bt, aro, dedo: w(bx, by, 0.12), alvo: w(bx, by, 0.1) };
    // vasos de flor e caminho de pedra
    const vaso = w(0.2, 0, 0.32); add(new T.CylinderGeometry(0.13, 0.1, 0.24, 20), M('#c9663f'), vaso.x, 0.12, vaso.z); for (let i = 0; i < 9; i++) { const a = i * 2.4, r = 0.03 + (i % 3) * 0.05; bola(0.055, i % 3 ? m.folha : M(l < 0 ? '#ff5c8a' : '#ffcc13'), vaso.x + Math.cos(a) * r, 0.31 + (i % 4) * 0.035, vaso.z + Math.sin(a) * r); }
    for (let i = 0; i < 5; i++) { const p = w(0.95 + i * 0.12, 0, 1.15 + i * 0.52), o = add(new T.CylinderGeometry(0.25, 0.27, 0.04, 18), m.pedra, p.x, 0.02, p.z, cena, false); o.scale.set(1.25, 1, 0.8); o.rotation.y = i; }
  });

  // ---------- sala ----------
  { const t = add(new T.CylinderGeometry(1.05, 1.05, 0.02, 48), M('#fff1d6', { roughness: 1 }), 0, 0.11, -0.1, cena, false); t.scale.z = 0.72; const t2 = add(new T.CylinderGeometry(0.82, 0.82, 0.022, 48), M('#4fb3bf', { roughness: 1 }), 0, 0.112, -0.1, cena, false); t2.scale.z = 0.7; }
  { const s = new T.Group(); s.position.set(0, 0.1, -1.15); cena.add(s); add(arredondada(2, 0.3, 0.75, 0.08), m.sofa, 0, 0.24, 0, s); add(arredondada(2, 0.62, 0.22, 0.09), m.sofa, 0, 0.55, -0.32, s); [-1, 1].forEach(l => { add(arredondada(0.22, 0.52, 0.8, 0.09), m.sofa, l * 1.02, 0.34, 0.02, s); add(arredondada(0.86, 0.14, 0.62, 0.06), M('#f58d60', { roughness: 0.9 }), l * 0.45, 0.42, 0.06, s); }); const al = add(arredondada(0.34, 0.34, 0.12, 0.055), M('#ffcc13', { roughness: 0.9 }), 0.72, 0.65, -0.12, s); al.rotation.set(-0.3, -0.3, 0.2); }
  // quadros, abajur e estante
  [[-1.5, 1.72, '#ffcc13', '#2f80ed'], [1.5, 1.72, '#8b4fd8', '#ffb3c7']].forEach(([x, y, a, b]) => { add(arredondada(0.5, 0.6, 0.05, 0.02), m.madeira, x, y, F + 0.03); add(new T.PlaneGeometry(0.4, 0.5), M(b), x, y, F + 0.062); add(new T.CircleGeometry(0.12, 28), M(a), x, y + 0.04, F + 0.066); });
  { const g = new T.Group(); g.position.set(1.55, 0.1, -1.25); cena.add(g); add(new T.CylinderGeometry(0.15, 0.17, 0.03, 24), m.escuro, 0, 0.015, 0, g); add(new T.CylinderGeometry(0.014, 0.014, 1.15, 10), m.escuro, 0, 0.58, 0, g); add(new T.CylinderGeometry(0.13, 0.21, 0.26, 28, 1, true), M('#fff0c4', { emissive: '#ffd27a', emissiveIntensity: 0.6, side: T.DoubleSide }), 0, 1.2, 0, g); }
  { const g = new T.Group(); g.position.set(-1.62, 0.1, -1.3); cena.add(g); add(new T.CylinderGeometry(0.17, 0.13, 0.3, 24), M('#ffffff'), 0, 0.15, 0, g); for (let i = 0; i < 9; i++) { const f = bola(0.1, i % 2 ? m.folha : m.folha2, Math.cos(i * 2.4) * 0.15, 0.55 + i * 0.05, Math.sin(i * 2.4) * 0.12, [0.6, 1.9, 0.35], g); f.rotation.set(0.2, i * 2.4, Math.cos(i * 2.4) * -0.6); } }

  // ---------- pessoas (olham para +z; +x é a esquerda delas) ----------
  const entre = (o, a, b) => { o.position.copy(a).add(b).multiplyScalar(0.5); o.quaternion.setFromUnitVectors(V(0, 1, 0), b.clone().sub(a).normalize()); };
  const membro = (r, c, mat, pai) => add(new T.CapsuleGeometry(r, c, 6, 16), mat, 0, 0, 0, pai);
  function pessoa({ pele, camisa, calca, cabelo, tenis = m.branco, bone, longo, sentada }) {
    const g = new T.Group(); cena.add(g); const q = sentada ? 0.16 : 0.62, corpo = new T.Group(); corpo.position.y = q; g.add(corpo);
    const tronco = add(new T.CapsuleGeometry(0.155, 0.24, 8, 24), camisa, 0, 0.24, 0, corpo); tronco.scale.z = 0.78; bola(0.155, calca, 0, 0.05, 0, [1, 0.7, 0.8], corpo);
    [-1, 1].forEach(l => { const a = V(l * 0.08, q, 0), j = sentada ? V(l * 0.3, q + 0.03, 0.2) : V(l * 0.085, 0.34, 0.01), p = sentada ? V(-l * 0.07, q - 0.01, l > 0 ? 0.33 : 0.25) : V(l * 0.085, 0.07, 0); entre(membro(0.07, a.distanceTo(j), calca, g), a, j); entre(membro(0.06, j.distanceTo(p) - 0.02, calca, g), j, p); bola(0.075, tenis, p.x, p.y - 0.025, p.z + 0.04, [0.9, 0.65, 1.45], g); });
    add(new T.CylinderGeometry(0.05, 0.055, 0.1, 14), pele, 0, 0.5, 0, corpo);
    const cabeca = new T.Group(); cabeca.position.set(0, 0.68, 0.01); corpo.add(cabeca);
    bola(0.17, pele, 0, 0, 0, [0.95, 1.04, 0.97], cabeca); [-1, 1].forEach(l => { bola(0.036, pele, l * 0.163, -0.01, 0, [0.6, 1, 0.9], cabeca); bola(0.021, m.preto, l * 0.062, 0.015, 0.152, [0.85, 1.25, 0.6], cabeca); bola(0.007, m.branco, l * 0.062 + 0.007, 0.026, 0.166, null, cabeca); const s = add(tubo([[l * 0.035, 0.068, 0.158], [l * 0.065, 0.078, 0.153], [l * 0.092, 0.068, 0.139]], 0.007, false, 8), cabelo, 0, 0, 0, cabeca); s.castShadow = false; });
    bola(0.022, pele, 0, -0.02, 0.17, null, cabeca); add(tubo([[-0.05, -0.062, 0.153], [0, -0.084, 0.156], [0.05, -0.062, 0.153]], 0.008, false, 12), m.boca, 0, 0, 0, cabeca);
    const ca = add(new T.SphereGeometry(0.183, 28, 18, 0, Math.PI * 2, 0, Math.PI * 0.52), cabelo, 0, 0.012, -0.018, cabeca); ca.rotation.x = -0.42;
    if (longo) [-1, 1].forEach(l => { bola(0.085, cabelo, l * 0.19, 0.03, -0.07, [0.85, 1, 0.85], cabeca); bola(0.03, M('#ffcc13'), l * 0.145, 0.035, -0.06, null, cabeca); });
    if (bone) { const b = add(new T.SphereGeometry(0.19, 28, 16, 0, Math.PI * 2, 0, Math.PI * 0.46), bone, 0, 0.03, -0.008, cabeca); b.rotation.x = -0.12; const aba = add(new T.CylinderGeometry(0.135, 0.135, 0.016, 28), bone, 0, 0.068, 0.15, cabeca); aba.scale.z = 0.95; aba.rotation.x = 0.12; }
    // braço com cotovelo: a mão vai para onde for pedido
    const bracos = {}; [-1, 1].forEach(l => { const o = V(l * 0.185, 0.38, 0), A = 0.2, B = 0.21, cima = membro(0.052, A, camisa, corpo), baixo = membro(0.04, B, pele, corpo), mao = bola(0.05, pele, 0, 0, 0, null, corpo); bracos[l] = h => { const v = h.clone().sub(o), n = Math.min(v.length(), A + B - 0.004); v.normalize(); const alvo = o.clone().addScaledVector(v, n), k = (A * A - B * B + n * n) / (2 * n), dobra = V(l * 0.5, -1, -0.3); dobra.addScaledVector(v, -dobra.dot(v)).normalize(); const c = o.clone().addScaledVector(v, k).addScaledVector(dobra, Math.sqrt(Math.max(0, A * A - k * k))); entre(cima, o, c); entre(baixo, c, alvo); mao.position.copy(alvo); }; bracos[l](V(l * 0.24, 0.0, 0.05)); });
    return { g, corpo, cabeca, bracos };
  }
  const gente = {
    frente: pessoa({ pele: m.pele2, camisa: M('#e5383b'), calca: M('#34456b'), cabelo: M('#22160f'), bone: M('#e5383b', { roughness: 0.6 }) }), // entregador de pizza
    fundos: pessoa({ pele: m.pele, camisa: M('#ffcc13'), calca: M('#7a4fc4'), cabelo: M('#5b2f17'), longo: true }), // amiga com a bola
  };
  Object.entries(LADOS).forEach(([nome, l]) => {
    const p = gente[nome], w = pontos[nome].w, pe = w(2.36, 0, 0.44), al = w(1.7, 0, 0.44); p.g.position.copy(pe); p.g.scale.setScalar(1.12); p.g.lookAt(al.x, 0, al.z); p.g.updateWorldMatrix(true, true);
    p.lado = -l; p.descanso = V(p.lado * 0.25, 0.0, 0.07); p.aperta = p.corpo.worldToLocal(pontos[nome].dedo.clone()); p.giro = p.g.rotation.y; p.mira = V(0, 0, 0);
    const alvo = new T.Mesh(new T.BoxGeometry(1.15, 1.7, 0.9), new T.MeshBasicMaterial({ visible: false })); alvo.position.copy(w(2.2, 0.85, 0.4)); alvo.rotation.y = pontos[nome].g.rotation.y; alvo.userData.botao = nome; cena.add(alvo); p.alvo = alvo;
  });
  { // o que cada um traz no outro braço
    const f = gente.frente, cx = new T.Group(); cx.position.set(-0.13, 0.17, 0.27); f.corpo.add(cx); [0, 0.062].forEach(y => { add(arredondada(0.4, 0.052, 0.4, 0.012), M('#e8c79a'), 0, y, 0, cx); add(arredondada(0.404, 0.012, 0.404, 0.005), M('#e5383b'), 0, y + 0.02, 0, cx); }); f.bracos[-1](V(-0.16, 0.13, 0.26));
    const a = gente.fundos, b = bola(0.15, M('#ffffff', { roughness: 0.5 }), 0.24, 0.12, 0.17, null, a.corpo); for (let i = 0; i < 12; i++) { const y = 1 - 2 * (i + 0.5) / 12, r = Math.sqrt(1 - y * y), v = V(Math.cos(i * 2.4) * r, y, Math.sin(i * 2.4) * r), o = add(new T.CircleGeometry(0.042, 5), m.escuro, 0, 0, 0, b, false); o.position.copy(v).multiplyScalar(0.1503); o.lookAt(b.localToWorld(v.clone().multiplyScalar(2))); } a.bracos[1](V(0.3, 0.13, 0.3));
  }
  // dentro de casa: quem mora ali e o mesmo cachorro do carro
  const mora = pessoa({ pele: M('#c98b5f', { roughness: 0.7 }), camisa: M('#2bb3a3'), calca: M('#3a4a78'), cabelo: M('#1d1411'), tenis: M('#ff8fab'), longo: true, sentada: true }); mora.g.position.set(-0.52, 0.45, -1.02); mora.g.scale.setScalar(1.05);
  const livro = new T.Group(); livro.position.set(0, 0.17, 0.27); livro.rotation.x = 0.75; mora.corpo.add(livro); [-1, 1].forEach(l => { const o = caixa(0.15, 0.012, 0.2, M('#8b4fd8'), l * 0.073, 0, 0, livro); o.rotation.z = l * 0.2; const o2 = caixa(0.135, 0.012, 0.18, m.branco, l * 0.07, 0.012, 0, livro); o2.rotation.z = l * 0.2; mora.bracos[l](V(l * 0.15, 0.15, 0.25)); });
  const pelo = M('#c98a48', { roughness: 1 }), claro = M('#f0d9b8', { roughness: 1 }), orelha = M('#8f5629', { roughness: 1 }), cao = new T.Group(); cao.position.set(0.5, 0.13, -0.25); cao.scale.setScalar(1.45); cena.add(cao);
  bola(0.13, pelo, 0, 0.12, 0, [0.95, 1.15, 1], cao); bola(0.09, claro, 0, 0.15, 0.065, [0.85, 1.2, 0.8], cao); [-0.055, 0.055].forEach(x => { bola(0.035, pelo, x, 0.07, 0.11, [1, 2, 1], cao); bola(0.036, claro, x, 0.015, 0.135, [1, 0.7, 1.3], cao); });
  const focinho = new T.Group(); focinho.position.set(0, 0.33, 0.04); cao.add(focinho); bola(0.1, pelo, 0, 0, 0, [1, 0.95, 0.95], focinho); bola(0.055, claro, 0, -0.03, 0.085, [1.05, 0.8, 1.1], focinho); bola(0.019, m.preto, 0, -0.008, 0.143, [1.3, 0.9, 0.8], focinho); [-0.042, 0.042].forEach(x => bola(0.013, m.preto, x, 0.028, 0.088, null, focinho)); bola(0.02, M('#ef6f7c'), 0, -0.078, 0.115, [0.9, 1, 0.4], focinho);
  const orelhas = [-1, 1].map(l => { const o = new T.Group(); o.position.set(l * 0.085, 0.05, -0.005); focinho.add(o); bola(0.05, orelha, l * 0.012, -0.05, 0, [0.45, 1.35, 0.85], o); return o; });
  const rabo = new T.Group(); rabo.position.set(0, 0.05, -0.12); cao.add(rabo); add(tubo([[0, 0, 0], [0, 0.07, -0.07], [0, 0.18, -0.07]], 0.018), pelo, 0, 0, 0, rabo);

  // ---------- a regra e a campainha ----------
  const zp = F + 0.07, yOr = 2.17; placas.push(add(arredondada(0.62, 0.36, 0.12, 0.045), M('#8b4fd8', { roughness: 0.4 }), 0, yOr, zp)); const letra = new T.Mesh(new T.PlaneGeometry(0.54, 0.28), new T.MeshBasicMaterial({ map: tela(256, 132, placa('OR', '#8b4fd8')), toneMapped: false })); letra.position.set(0, yOr, zp + 0.062); cena.add(letra); placas.push(letra);
  const sino = new T.Group(); sino.position.set(0, 1.83, zp + 0.17); cena.add(sino); caixa(0.07, 0.05, 0.3, m.escuro, 0, 1.84, zp + 0.08);
  add(new T.LatheGeometry([[0.001, -0.02], [0.075, -0.025], [0.12, -0.07], [0.145, -0.17], [0.165, -0.28], [0.215, -0.37], [0.25, -0.41], [0.25, -0.435], [0.225, -0.435], [0.14, -0.28], [0.11, -0.08], [0.001, -0.05]].map(([x, y]) => new T.Vector2(x, y)), 44), m.latao, 0, 0, 0, sino).material.side = T.DoubleSide; add(new T.TorusGeometry(0.035, 0.013, 10, 24), m.latao, 0, 0.005, 0, sino);
  const badalo = new T.Group(); badalo.position.y = -0.08; sino.add(badalo); add(new T.CylinderGeometry(0.012, 0.012, 0.36, 8), m.escuro, 0, -0.18, 0, badalo); bola(0.055, M('#b87400', { metalness: 0.5, roughness: 0.35 }), 0, -0.39, 0, null, badalo);
  const ondas = Array.from({ length: 3 }, () => { const o = new T.Mesh(new T.RingGeometry(0.93, 1, 56), new T.MeshBasicMaterial({ color: ENERGIA, transparent: true, opacity: 0, depthWrite: false, toneMapped: false })); o.position.set(0, 1.58, zp + 0.05); cena.add(o); return o; });
  // fios: do botão, por cima da porta, pelo forro, até a OR; e da OR até a campainha
  const fio = (pts, n) => { const c = new T.CatmullRomCurve3(pts, false, 'catmullrom', 0.05), mat = liso(PARADO); mat.toneMapped = false; const o = new T.Mesh(new T.TubeGeometry(c, 160, 0.02, 8), mat); cena.add(o); const bolas = Array.from({ length: n }, () => { const b = new T.Mesh(new T.SphereGeometry(0.036, 12, 10), new T.MeshBasicMaterial({ color: '#fff3b0', toneMapped: false })); b.visible = false; cena.add(b); return b; }); return { c, mat, bolas }; };
  const fios = { sai: fio([V(0, yOr - 0.17, zp + 0.03), V(0, 1.86, zp + 0.03)], 2) };
  Object.entries(LADOS).forEach(([nome, l]) => { const w = pontos[nome].w; fios[nome] = fio([w(1.86, 1.36, 0.03), w(1.86, 2.31, 0.03), w(1.82, 2.34, 0.03), w(0.12, 2.34, 0.03), w(0.02, 2.34, 0.1), V(l * (X - 0.12), 2.36, Z - 0.12), V(l * 1.35, 2.44, F + 0.2), V(l * 1.3, yOr, F + 0.05), V(l * 0.3, yOr, F + 0.05)], 12); });

  // ---------- luzes ----------
  cena.add(new T.HemisphereLight('#dff1ff', '#a8b98a', 1.9)); const sol = new T.DirectionalLight('#fff0d2', 2.5); sol.position.set(-3.5, 8, 9); sol.castShadow = true; sol.shadow.mapSize.set(2048, 2048); Object.assign(sol.shadow.camera, { left: -7, right: 7, top: 6, bottom: -5, near: 1, far: 26 }); sol.shadow.bias = -0.0006; sol.shadow.normalBias = 0.02; sol.shadow.radius = 4; cena.add(sol);
  const lampada = new T.PointLight('#ffe2b0', 5, 6, 1.6); lampada.position.set(0, 2.1, 0.2); cena.add(lampada);

  const raio = new T.Raycaster(), alvos = Object.values(gente).map(p => p.alvo), tmp = V();
  return {
    tamanho(w, h, razao = 1) {
      render.setPixelRatio(Math.min(devicePixelRatio || 1, 1.5) * razao); render.setSize(w, h, false); cam.aspect = w / h;
      const empe = cam.aspect < 1.6, meia = empe ? 4.45 : 5.05; placas.forEach(o => o.scale.set(empe ? 1.45 : 1, empe ? 1.45 : 1, 1)); cam.position.set(0, 1.95, 9.2); cam.fov = Math.atan(meia / cam.aspect / 9.2) * 360 / Math.PI; cam.lookAt(0, empe ? 0.4 : 1.38, 0); cam.updateProjectionMatrix();
    },
    botao(nome, t) { // t: 0 solto, 1 pressionado; o botão só afunda quando o dedo encosta
      const p = gente[nome], b = pontos[nome], s = t * t * (3 - 2 * t); tmp.lerpVectors(p.descanso, p.aperta, s); tmp.z += Math.sin(s * Math.PI) * 0.1; p.bracos[p.lado](tmp);
      p.corpo.rotation.x = s * 0.05; p.cabeca.rotation.y = p.lado * s * 0.4; b.bt.position.z = 0.07 - Math.max(0, t - 0.85) / 0.15 * 0.03; const on = t > 0.93; b.mb.color.set(on ? ENERGIA : PARADO); b.mb.emissive.set(on ? ENERGIA : PARADO); b.mb.emissiveIntensity = on ? 0.55 : 0.35; b.aro.scale.setScalar(on ? 1.18 : 1); render.shadowMap.needsUpdate = true;
    },
    // ate: quanto do fio a energia já percorreu (0 a 1)
    energia(nome, ate, fase) { const f = fios[nome]; f.mat.color.set(ate >= 1 ? ENERGIA : PARADO); f.bolas.forEach((b, i) => { const k = (i / f.bolas.length + fase) % 1; b.visible = ate > 0 && k <= ate; if (b.visible) f.c.getPointAt(k, b.position); }); },
    toca(v, s) { // v: força do toque, s: tempo em segundos
      sino.rotation.z = Math.sin(s * 15) * 0.42 * v; badalo.rotation.z = Math.sin(s * 15 - 1.5) * 0.4 * v; ondas.forEach((o, i) => { const k = (s * 0.85 + i / 3) % 1; o.scale.setScalar(0.3 + k * 0.62); o.material.opacity = v * (1 - k) * 0.9; });
      m.latao.emissiveIntensity = 0.25 + v * 0.55; rabo.rotation.z = Math.sin(s * 16) * 0.6 * v; orelhas.forEach((o, i) => { o.rotation.z = (i ? 1 : -1) * 0.75 * v; }); cao.position.y = 0.13 + Math.abs(Math.sin(s * 7)) * 0.06 * v; livro.rotation.x = 0.75 + 0.35 * v;
    },
    olhar(v) { focinho.rotation.y = v * 0.95; mora.cabeca.rotation.y = v * 0.85; }, // -1 frente, 1 fundos
    calma(v) { mora.cabeca.rotation.x = 0.28 * (1 - v); },
    vento(s) { nuvens.forEach((n, i) => { n.position.x += Math.sin(s * 0.05 + i) * 0.0008; }); },
    desenha() { render.render(cena, cam); },
    acha(x, y) { raio.setFromCamera(new T.Vector2(x * 2 - 1, 1 - y * 2), cam); const a = raio.intersectObjects(alvos)[0]; return a ? a.object.userData.botao : null; },
    ponto(nome) { const v = pontos[nome].alvo.clone().project(cam); return [(v.x + 1) / 2, (1 - v.y) / 2]; },
    solta() { cena.traverse(o => { o.geometry?.dispose(); [o.material].flat().forEach(k => { k?.map?.dispose(); k?.dispose?.(); }); }); render.dispose(); },
  };
}

// ---------- vida: demonstra sozinha até o aluno assumir; depois é ele quem escolhe quem aperta ----------
export function montarCampainha3D(caixa, tocar) {
  const canvas = caixa.querySelector('canvas'), dedo = caixa.querySelector('.c3mao'), casa = criarCampainha3D(canvas); // sem WebGL, o erro sobe e a cena desenhada entra no lugar
  const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches, nomes = ['frente', 'fundos'];
  const est = { frente: { t: 0, alvo: 0, e: 0, som: 0 }, fundos: { t: 0, alvo: 0, e: 0, som: 0 } };
  let demo = !quieto, sai = 0, forca = 0, tocando = false, desde = 0, rodando = false, antes = 0, fase = 0, tempo = 0, olha = 0, lentos = 0, razao = 1, nitida = false, voltas = 0;
  const perto = (a, b, d) => a + Math.sign(b - a) * Math.min(Math.abs(b - a), d);
  function pintar() {
    nomes.forEach(n => { const p = est[n]; if (p.visto !== p.t) { casa.botao(n, p.t); p.visto = p.t; } casa.energia(n, p.e, fase); caixa.classList.toggle('ab-' + n, p.t > 0.93); });
    casa.energia('sai', sai, fase * 2 % 1); caixa.classList.toggle('ab-sino', tocando); casa.toca(forca, quieto ? 0.1 : tempo); casa.olhar(olha); casa.calma(forca); casa.desenha();
  }
  function quadro(agora) {
    if (!canvas.isConnected) { rodando = false; obs.disconnect(); casa.solta(); return; }
    const bruto = (agora - antes) / 1000, dt = quieto ? 9 : Math.min(bruto, 0.05); antes = agora;
    // computador lento: desenha em resolução menor em vez de travar
    lentos = bruto > 0.06 ? lentos + 1 : Math.max(0, lentos - 1); if (lentos > 8 && razao > 0.5) { razao *= 0.7; lentos = 0; ajustar(); }
    nomes.forEach(n => { const p = est[n], on = p.t > 0.93; p.t = perto(p.t, p.alvo, dt * 2.6); if (p.t > 0.93 && !on) tocar('tecla'); p.e = p.t > 0.93 ? perto(p.e, 1, dt * 1.7) : 0; });
    const chegou = nomes.some(n => est[n].e >= 1); sai = chegou ? perto(sai, 1, dt * 5) : 0; const toca = sai >= 1;
    if (toca !== tocando) { tocando = toca; desde = 1.9; voltas = 0; }
    if (tocando) { desde += dt; if (desde > 1.8 && voltas < 3) { desde = 0; voltas++; tocar('campainha'); } }
    const meta = tocando ? 1 : 0, rumo = tocando ? (est.fundos.e >= 1 ? 1 : 0) - (est.frente.e >= 1 ? 1 : 0) : 0;
    forca = perto(forca, meta, dt * (tocando ? 6 : 2)); olha = quieto ? rumo : olha + (rumo - olha) * Math.min(1, dt * 6); if (Math.abs(rumo - olha) < 0.004) olha = rumo;
    if (!quieto) { fase = (fase + dt * 0.32) % 1; tempo += dt; }
    pintar();
    const mexe = forca !== meta || olha !== rumo || nomes.some(n => est[n].t !== est[n].alvo || (est[n].e > 0 && est[n].e < 1));
    if (mexe || (!quieto && nomes.some(n => est[n].alvo))) return requestAnimationFrame(quadro);
    rodando = false; if (razao < 1) { const baixa = razao; razao = 1; ajustar(); razao = baixa; nitida = true; } // parou: um quadro final em resolução cheia
  }
  const acordar = () => { if (!rodando) { if (nitida) { nitida = false; ajustar(); } rodando = true; antes = performance.now(); requestAnimationFrame(quadro); } };
  function ajustar() { const w = canvas.offsetWidth, h = canvas.offsetHeight; if (w && h) { casa.tamanho(w, h, razao); pintar(); } }
  const mover = (n, aperta) => { est[n].alvo = aperta ? 1 : 0; caixa.querySelector(`[data-porta=${n}]`).setAttribute('aria-pressed', String(aperta)); acordar(); };
  const pegar = n => { if (demo) { demo = false; dedo.style.opacity = 0; nomes.forEach(o => { if (o !== n) mover(o, false); }); } mover(n, !est[n].alvo); };
  const onde = e => { const r = canvas.getBoundingClientRect(); return casa.acha((e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height); };
  canvas.addEventListener('click', e => { const n = onde(e); if (n) pegar(n); });
  canvas.addEventListener('pointermove', e => { canvas.style.cursor = onde(e) ? 'pointer' : 'default'; });
  caixa.querySelectorAll('[data-porta]').forEach(b => { b.addEventListener('click', () => pegar(b.dataset.porta)); b.addEventListener('keydown', e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); pegar(b.dataset.porta); } }); });
  const obs = new ResizeObserver(ajustar); obs.observe(canvas); ajustar(); caixa.classList.add('pronta');
  if (quieto) { mover('frente', true); return; }
  const ir = n => { const [x, y] = casa.ponto(n); dedo.style.left = x * 100 + '%'; dedo.style.top = y * 100 + '%'; dedo.style.opacity = 1; };
  const some = () => { dedo.style.opacity = 0; }, clica = n => { dedo.classList.remove('aperta'); void dedo.offsetWidth; dedo.classList.add('aperta'); mover(n, true); };
  // primeiro a frente, depois os fundos, por fim os dois juntos
  const passos = [[1000, () => ir('frente')], [850, () => clica('frente')], [400, some], [3300, () => mover('frente', false)], [1300, () => ir('fundos')], [850, () => clica('fundos')], [400, some], [3300, () => mover('fundos', false)], [1300, () => { mover('frente', true); mover('fundos', true); }], [3700, () => nomes.forEach(n => mover(n, false))], [900, some]];
  let k = 0; const seguir = () => setTimeout(() => { if (!demo || !canvas.isConnected) return; passos[k][1](); k = (k + 1) % passos.length; seguir(); }, passos[k][0]); seguir();
}
