// Interior do carro em 3D (porta OR): quem olha está sentado dentro, virado para as duas portas do lado do motorista, à noite.
// As portas giram de verdade e a luz do teto é uma luz de verdade: ilumina os bancos, o painel e a rua pela porta aberta.
import * as T from './lib/three.module.min.js';

const rnd = (s => () => (s = (s * 16807) % 2147483647) / 2147483647)(7);
const V = (...a) => new T.Vector3(...a);

// ---------- texturas desenhadas na hora ----------
function tela(w, h, pinta, repete) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; pinta(c.getContext('2d'), w, h);
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4;
  if (repete) { t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(...repete); }
  return t;
}
const granulado = (base, forca, w = 256) => (g, W, H) => { g.fillStyle = base; g.fillRect(0, 0, W, H); for (let i = 0; i < W * H / 6; i++) { const v = rnd() > 0.5 ? 255 : 0; g.fillStyle = `rgba(${v},${v},${v},${rnd() * forca})`; g.fillRect(rnd() * W, rnd() * H, 2, 2); } };
const mostrador = (g, W, H) => {
  g.fillStyle = '#070b12'; g.fillRect(0, 0, W, H);
  [[W * 0.27, 'km/h', 0.15], [W * 0.73, 'rpm', 0.05]].forEach(([x, nome, v]) => {
    const y = H * 0.55, r = H * 0.4; g.strokeStyle = '#3f8cff'; g.lineWidth = 5; g.beginPath(); g.arc(x, y, r, Math.PI * 0.8, Math.PI * 2.2); g.stroke();
    for (let i = 0; i <= 10; i++) { const a = Math.PI * (0.8 + 0.14 * i); g.strokeStyle = i > 7 ? '#ff5a5a' : '#dfeaff'; g.lineWidth = 4; g.beginPath(); g.moveTo(x + Math.cos(a) * r * 0.78, y + Math.sin(a) * r * 0.78); g.lineTo(x + Math.cos(a) * r * 0.92, y + Math.sin(a) * r * 0.92); g.stroke(); }
    const a = Math.PI * (0.8 + 1.4 * v); g.strokeStyle = '#ff8a00'; g.lineWidth = 6; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * r * 0.75, y + Math.sin(a) * r * 0.75); g.stroke();
    g.fillStyle = '#9fc0ff'; g.font = `700 ${H * 0.11}px sans-serif`; g.textAlign = 'center'; g.fillText(nome, x, y + r * 0.6);
  });
};
const telinha = (g, W, H) => { const f = g.createLinearGradient(0, 0, W, H); f.addColorStop(0, '#12365f'); f.addColorStop(1, '#0a1c36'); g.fillStyle = f; g.fillRect(0, 0, W, H); g.fillStyle = '#eaf3ff'; g.textAlign = 'center'; g.font = `800 ${H * 0.42}px sans-serif`; g.fillText('21:30', W / 2, H * 0.52); g.font = `600 ${H * 0.15}px sans-serif`; g.fillStyle = '#8fb8ff'; g.fillText('♪ rádio', W / 2, H * 0.8); };
const ceu = (g, W, H) => { const f = g.createLinearGradient(0, 0, 0, H); f.addColorStop(0, '#0a1230'); f.addColorStop(0.42, '#1d2f63'); f.addColorStop(0.52, '#4a5a94'); f.addColorStop(1, '#1a2340'); g.fillStyle = f; g.fillRect(0, 0, W, H); for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(255,255,255,${0.3 + rnd() * 0.7})`; const r = rnd() * 1.5 + 0.5; g.fillRect(rnd() * W, rnd() * H * 0.44, r, r); } };

// ---------- formas ----------
// normais suaves nas curvas e quina viva nos ângulos fortes
function suave(g, quina = 0.75) {
  const p = g.attributes.position, n = p.count, faces = [], por = new Map(), a = V(), b = V(), c = V();
  for (let i = 0; i < n; i += 3) { a.fromBufferAttribute(p, i); b.fromBufferAttribute(p, i + 1); c.fromBufferAttribute(p, i + 2); faces.push(b.clone().sub(a).cross(c.clone().sub(a))); for (let k = 0; k < 3; k++) { const ch = [p.getX(i + k), p.getY(i + k), p.getZ(i + k)].map(v => Math.round(v * 2e4)).join(); por.has(ch) ? por.get(ch).push(i / 3) : por.set(ch, [i / 3]); } }
  const un = faces.map(f => f.clone().normalize()), saida = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { const f = i / 3 | 0, ch = [p.getX(i), p.getY(i), p.getZ(i)].map(v => Math.round(v * 2e4)).join(), t = V(); por.get(ch).forEach(j => { if (un[j].dot(un[f]) > quina) t.add(faces[j]); }); t.normalize(); saida.set([t.x, t.y, t.z], i * 3); }
  g.setAttribute('normal', new T.BufferAttribute(saida, 3)); return g;
}
function arredondada(w, h, p, r) { // caixa com cantos macios, centrada
  const b = Math.min(r, p / 2 - 0.001), W = w / 2 - b, H = h / 2 - b, q = Math.min(r, W, H), s = new T.Shape();
  s.moveTo(-W + q, -H); s.lineTo(W - q, -H); s.quadraticCurveTo(W, -H, W, -H + q); s.lineTo(W, H - q); s.quadraticCurveTo(W, H, W - q, H); s.lineTo(-W + q, H); s.quadraticCurveTo(-W, H, -W, H - q); s.lineTo(-W, -H + q); s.quadraticCurveTo(-W, -H, -W + q, -H);
  const g = new T.ExtrudeGeometry(s, { depth: p - 2 * b, bevelEnabled: true, bevelSize: b, bevelThickness: b, bevelSegments: 5, curveSegments: 6 });
  g.translate(0, 0, -(p / 2 - b)); return suave(g);
}
const perfil = (pts, espessura, furos = [], chanfro = 0.008) => { // desenho lateral (z,y) com espessura em x
  const s = new T.Shape(pts.map(p => new T.Vector2(...p))); furos.forEach(f => s.holes.push(new T.Path(f.map(p => new T.Vector2(...p)))));
  const g = new T.ExtrudeGeometry(s, { depth: espessura, bevelEnabled: chanfro > 0, bevelSize: chanfro, bevelThickness: chanfro, bevelSegments: 2 });
  g.rotateY(-Math.PI / 2); g.translate(espessura / 2, 0, 0); return suave(g, 0.85); // z do desenho vira z do mundo
};
const tubo = (pts, r, fechado = false, n = 40) => new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p => V(...p)), fechado), n, r, 10, fechado);

export function criarCarro3D(canvas) {
  const render = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: 'low-power' });
  render.shadowMap.enabled = true; render.shadowMap.type = T.PCFSoftShadowMap; render.shadowMap.autoUpdate = false;
  render.toneMapping = T.ACESFilmicToneMapping; render.toneMappingExposure = 1.15;
  const cena = new T.Scene(), cam = new T.PerspectiveCamera(50, 2.37, 0.05, 120);
  cena.fog = new T.Fog('#1d2b55', 14, 60);

  const M = (cor, op = {}) => new T.MeshStandardMaterial({ color: cor, roughness: 0.75, ...op });
  const m = {
    plastico: M('#414a59', { roughness: 0.62, bumpMap: tela(128, 128, granulado('#808080', 0.5), [6, 6]), bumpScale: 0.4 }), escuro: M('#171b22', { roughness: 0.5 }), couroLiso: M('#7d5333', { roughness: 0.55 }),
    forro: M('#c9c2b4', { roughness: 0.95, side: T.DoubleSide }), metal: M('#c8d2de', { roughness: 0.28, metalness: 0.75 }), lata: M('#2f80ed', { roughness: 0.32, metalness: 0.25 }), painelPorta: M('#69717f', { roughness: 0.7 }),
    vidro: new T.MeshPhysicalMaterial({ color: '#9fc4ff', transparent: true, opacity: 0.1, roughness: 0.05, side: T.DoubleSide, depthWrite: false }), tapete: M('#20242c', { roughness: 1 }), borracha: M('#0c0e12', { roughness: 0.9 }),
  };
  const add = (geo, mat, x = 0, y = 0, z = 0, pai = cena, sombra = true) => { const o = new T.Mesh(geo, mat); o.position.set(x, y, z); o.castShadow = sombra && mat !== m.vidro; o.receiveShadow = true; pai.add(o); return o; };

  // ---------- rua ----------
  const fundo = new T.Mesh(new T.SphereGeometry(80, 32, 20), new T.MeshBasicMaterial({ map: tela(1024, 512, ceu), side: T.BackSide, fog: false })); cena.add(fundo);
  const lua = new T.Mesh(new T.CircleGeometry(2.1, 40), new T.MeshBasicMaterial({ color: '#fff6d8', fog: false })); lua.position.set(13, 17, -58); lua.lookAt(0, 1, 0); cena.add(lua);
  const chao = add(new T.PlaneGeometry(120, 120), M('#ffffff', { map: tela(256, 256, granulado('#565d6b', 0.16), [60, 60]), roughness: 0.95 }), 0, -0.32, 0); chao.rotation.x = -Math.PI / 2;
  [-1, 1].forEach(l => { add(new T.BoxGeometry(3, 0.14, 90), M('#8d929c', { roughness: 0.95 }), l * 5.2, -0.25, -30); add(new T.PlaneGeometry(9, 90), M('#2f5d3c', { roughness: 1 }), l * 11, -0.17, -30).rotation.x = -Math.PI / 2; });
  for (let k = 0; k < 12; k++) add(new T.BoxGeometry(0.12, 0.01, 1.6), M('#d9dde5'), -1.9, -0.312, 3 - k * 3.6);
  const janela = new T.MeshBasicMaterial({ color: '#ffc561' });
  [[-9, -7, '#a9705a'], [-9.5, -15, '#6f86ab'], [-9, -24, '#b39a63'], [9.2, -8, '#7f9b8a'], [9.6, -17, '#b2806a'], [9, -27, '#7787a8'], [-8.6, 1.5, '#8a7a9c'], [8.8, 1.2, '#b39a63']].forEach(([x, z, cor], i) => {
    add(new T.BoxGeometry(4.2, 3, 5), M(cor, { roughness: 0.9 }), x, 1.2, z); const t = add(new T.ConeGeometry(3.9, 1.7, 4), M('#4a3336'), x, 3.5, z); t.rotation.y = Math.PI / 4;
    const l = x < 0 ? 1 : -1; [-1.2, 1.2].forEach((d, j) => { if ((i + j) % 3 === 2) return; const j2 = new T.Mesh(new T.PlaneGeometry(1, 1), janela); j2.position.set(x + l * 2.12, 1.5, z + d); j2.rotation.y = l * Math.PI / 2; cena.add(j2); const j3 = j2.clone(); j3.position.set(x + d, 1.5, z + 2.52); j3.rotation.y = 0; cena.add(j3); });
  });
  [[-6.1, -4], [6.2, -12], [-6.1, -20], [6.3, -4.4]].forEach(([x, z]) => { add(new T.CylinderGeometry(0.12, 0.16, 1.6, 8), M('#4d3a2c'), x, 0.5, z); [[0, 2, 1.05], [0.5, 1.6, 0.7], [-0.5, 1.7, 0.75]].forEach(([dx, y, r]) => add(new T.IcosahedronGeometry(r, 2), M('#2f6b45', { roughness: 1 }), x + dx, y, z)); });
  [[-3.9, -9], [3.9, -18]].forEach(([x, z]) => { add(new T.CylinderGeometry(0.05, 0.07, 4.6, 8), m.escuro, x, 2, z); const b = new T.Mesh(new T.SphereGeometry(0.2, 16, 12), new T.MeshBasicMaterial({ color: '#fff0c0', fog: false })); b.position.set(x, 4.3, z); cena.add(b); const p = new T.PointLight('#ffd9a0', 26, 14, 2); p.position.set(x, 4.1, z); cena.add(p); });

  // ---------- carroceria vista de dentro ----------
  add(new T.BoxGeometry(1.5, 0.04, 3.4), m.tapete, 0, -0.02, 0.3);
  const teto = perfil([[-0.36, 1.215], [-0.1, 1.255], [0.9, 1.26], [1.7, 1.2], [1.7, 1.3], [0.9, 1.34], [-0.1, 1.33], [-0.4, 1.27]], 1.42); add(teto, m.forro);
  const capo = perfil([[-1.02, 0.8], [-1.5, 0.79], [-2.0, 0.7], [-2.15, 0.55], [-2.15, 0.2], [-1.02, 0.2]], 1.36, [], 0.05); add(capo, m.lata);
  add(tubo([[-0.74, 0.8, -1.0], [-0.69, 1.03, -0.68], [-0.655, 1.23, -0.36]], 0.036), m.forro); // coluna da frente
  add(tubo([[-0.655, 1.23, -0.36], [-0.655, 1.265, 0.1], [-0.655, 1.265, 0.9], [-0.66, 1.2, 1.7]], 0.04), m.forro);
  add(perfil([[0.455, 0], [0.585, 0], [0.585, 0.72], [0.56, 1.26], [0.47, 1.26], [0.455, 0.72]], 0.07), m.forro, -0.735); // coluna do meio
  add(perfil([[1.7, 0], [2.3, 0], [2.3, 0.95], [1.95, 1.22], [1.66, 1.25], [1.7, 0.78]], 0.06), m.forro, -0.75); // coluna de trás
  add(new T.BoxGeometry(0.09, 0.07, 2.4), m.metal, -0.76, 0, 0.52); // soleira
  add(new T.BoxGeometry(0.06, 0.8, 0.35), m.escuro, -0.75, 0.4, -0.86);
  add(new T.BoxGeometry(1.5, 1.1, 0.05), m.painelPorta, 0, 0.4, 1.95);
  const vidroF = add(new T.BufferGeometry().setFromPoints([V(-0.72, 0.8, -1), V(0.72, 0.8, -1), V(0.64, 1.23, -0.36), V(-0.72, 0.8, -1), V(0.64, 1.23, -0.36), V(-0.64, 1.23, -0.36)]), m.vidro); vidroF.geometry.computeVertexNormals();

  // ---------- painel ----------
  add(perfil([[-1.02, 0.78], [-0.72, 0.8], [-0.6, 0.77], [-0.565, 0.7], [-0.6, 0.6], [-0.66, 0.5], [-0.74, 0.36], [-1.02, 0.36]], 1.42, [], 0.02), m.plastico);
  add(arredondada(1.36, 0.06, 0.03, 0.013), m.couroLiso, 0, 0.665, -0.572); // faixa de couro
  add(arredondada(1.36, 0.008, 0.012, 0.003), m.metal, 0, 0.628, -0.575);
  const capela = add(arredondada(0.4, 0.17, 0.16, 0.05), m.plastico, -0.36, 0.8, -0.62); capela.rotation.x = -0.12;
  const most = new T.Mesh(new T.PlaneGeometry(0.33, 0.125), new T.MeshBasicMaterial({ map: tela(512, 194, mostrador) })); most.position.set(-0.36, 0.807, -0.535); most.rotation.x = -0.12; cena.add(most);
  add(arredondada(0.32, 0.19, 0.03, 0.013), m.escuro, 0, 0.83, -0.575).rotation.x = -0.1;
  const visor = new T.Mesh(new T.PlaneGeometry(0.28, 0.155), new T.MeshBasicMaterial({ map: tela(512, 284, telinha) })); visor.position.set(0, 0.833, -0.557); visor.rotation.x = -0.1; cena.add(visor);
  [[-0.1, 0.55], [0.1, 0.55], [0.36, 0.72], [0.58, 0.72], [-0.63, 0.72]].forEach(([x, y]) => { const g = new T.Group(); g.position.set(x, y, y > 0.6 ? -0.568 : -0.62); cena.add(g); add(arredondada(0.15, 0.06, 0.03, 0.012), m.escuro, 0, 0, 0, g); [-0.014, 0, 0.014].forEach(d => add(new T.BoxGeometry(0.125, 0.004, 0.012), m.metal, 0, d, 0.014, g, false)); });
  [-0.07, 0, 0.07].forEach(x => add(new T.CylinderGeometry(0.02, 0.022, 0.03, 20), m.metal, x, 0.475, -0.655).rotation.x = Math.PI / 2 - 0.3);
  add(arredondada(0.36, 0.16, 0.02, 0.009), m.plastico, 0.4, 0.55, -0.62).rotation.x = 0.5; add(arredondada(0.08, 0.015, 0.02, 0.006), m.metal, 0.4, 0.595, -0.59);

  // ---------- volante ----------
  const volante = new T.Group(); volante.position.set(-0.36, 0.71, -0.36); volante.rotation.x = -0.42; cena.add(volante);
  add(new T.TorusGeometry(0.175, 0.017, 14, 56), m.escuro, 0, 0, 0, volante); add(arredondada(0.13, 0.1, 0.05, 0.022), m.plastico, 0, -0.01, -0.01, volante);
  [[-0.11, 0.005, 0], [0.11, 0.005, 0], [0, -0.11, Math.PI / 2]].forEach(([x, y, r]) => { const b = add(arredondada(0.12, 0.03, 0.018, 0.007), m.metal, x, y, -0.006, volante); b.rotation.z = r; });
  add(new T.TorusGeometry(0.02, 0.004, 8, 24), m.metal, 0, -0.005, 0.017, volante);
  add(new T.CylinderGeometry(0.035, 0.05, 0.3, 16), m.escuro, 0, 0, -0.17, volante).rotation.x = Math.PI / 2;

  // ---------- console, câmbio, bancos ----------
  add(arredondada(0.2, 0.2, 0.95, 0.03), m.plastico, 0, 0.26, -0.15); add(arredondada(0.17, 0.09, 0.34, 0.03), m.couroLiso, 0, 0.4, 0.2);
  add(new T.ConeGeometry(0.05, 0.08, 20), m.couroLiso, 0, 0.39, -0.24); add(new T.CylinderGeometry(0.008, 0.01, 0.12, 10), m.metal, 0, 0.45, -0.24); add(new T.SphereGeometry(0.03, 20, 14), m.escuro, 0, 0.52, -0.24);
  {
    const b = new T.Group(); b.position.set(-0.36, 0, 0.18); cena.add(b);
    add(arredondada(0.46, 0.17, 0.5, 0.07), m.couroLiso, 0, 0.28, -0.1, b);
    const enc = new T.Group(); enc.position.set(0, 0.3, 0.13); enc.rotation.x = 0.2; b.add(enc);
    add(arredondada(0.44, 0.52, 0.13, 0.06), m.couroLiso, 0, 0.23, 0, enc);
    [-1, 1].forEach(d => add(arredondada(0.06, 0.3, 0.125, 0.028), m.couroLiso, d * 0.205, 0.15, -0.012, enc));
    add(arredondada(0.26, 0.15, 0.1, 0.045), m.couroLiso, 0, 0.6, 0, enc); [-0.06, 0.06].forEach(x => add(new T.CylinderGeometry(0.007, 0.007, 0.1, 8), m.metal, x, 0.51, 0, enc));
    add(arredondada(0.34, 0.2, 0.012, 0.005), m.escuro, 0, 0.12, 0.068, enc); // bolso atrás do banco
    // banco de trás, inteiriço
    add(arredondada(1.36, 0.2, 0.52, 0.08), m.couroLiso, 0, 0.27, 1.3);
    const tr = new T.Group(); tr.position.set(0, 0.34, 1.6); tr.rotation.x = 0.2; cena.add(tr);
    [-0.45, 0, 0.45].forEach(x => { add(arredondada(0.44, 0.52, 0.15, 0.065), m.couroLiso, x, 0.24, 0, tr); if (x) add(arredondada(0.25, 0.14, 0.09, 0.04), m.couroLiso, x, 0.59, 0, tr); });
  }
  // cachorro no banco de trás
  const pelo = M('#c98a48', { roughness: 1 }), claro = M('#f0d9b8', { roughness: 1 }), orelha = M('#8f5629', { roughness: 1 }), preto = M('#17120f', { roughness: 0.25 });
  const cao = new T.Group(); cao.position.set(-0.34, 0.37, 1.3); cao.rotation.y = 1.9; cena.add(cao);
  const bola = (r, mat, x, y, z, e, pai) => { const o = add(new T.SphereGeometry(r, 28, 20), mat, x, y, z, pai); if (e) o.scale.set(...e); return o; };
  bola(0.13, pelo, 0, 0.12, 0, [0.95, 1.15, 1], cao); bola(0.09, claro, 0, 0.15, 0.065, [0.85, 1.2, 0.8], cao); [-0.055, 0.055].forEach(x => { bola(0.035, pelo, x, 0.07, 0.11, [1, 2, 1], cao); bola(0.036, claro, x, 0.015, 0.135, [1, 0.7, 1.3], cao); });
  const cabeca = new T.Group(); cabeca.position.set(0, 0.33, 0.04); cao.add(cabeca);
  bola(0.1, pelo, 0, 0, 0, [1, 0.95, 0.95], cabeca); bola(0.055, claro, 0, -0.03, 0.085, [1.05, 0.8, 1.1], cabeca); bola(0.019, preto, 0, -0.008, 0.143, [1.3, 0.9, 0.8], cabeca); [-0.042, 0.042].forEach(x => bola(0.013, preto, x, 0.028, 0.088, null, cabeca));
  [-1, 1].forEach(l => { const o = bola(0.05, orelha, l * 0.097, 0.0, -0.005, [0.45, 1.35, 0.85], cabeca); o.rotation.z = l * 0.25; }); bola(0.02, M('#ef6f7c'), 0, -0.078, 0.115, [0.9, 1, 0.4], cabeca);
  const rabo = new T.Group(); rabo.position.set(0, 0.05, -0.12); cao.add(rabo); add(tubo([[0, 0, 0], [0, 0.05, -0.07], [0, 0.14, -0.09]], 0.018), pelo, 0, 0, 0, rabo);
  // retrovisor
  const retro = add(arredondada(0.25, 0.07, 0.03, 0.013), m.escuro, 0, 1.13, -0.42); retro.rotation.x = 0.1; const esp = add(new T.PlaneGeometry(0.225, 0.052), M('#7f97bd', { roughness: 0.12, metalness: 0.9 }), 0, 1.13, -0.403, cena, false); esp.rotation.x = 0.1; add(new T.CylinderGeometry(0.008, 0.008, 0.1, 8), m.escuro, 0, 1.19, -0.43);

  // ---------- portas (cada uma gira na borda da frente) ----------
  const portas = {}, l = -1;
  const MOLDES = {
    frente: { z: -0.66, fora: [[0, 0.03], [1.1, 0.03], [1.1, 0.78], [1.07, 1.23], [0.36, 1.21], [0, 0.82]], furo: [[0.1, 0.82], [0.39, 1.15], [1.02, 1.165], [1.045, 0.8]], moldura: [[0.03, 0.8], [1.09, 0.8], [1.06, 1.21], [0.37, 1.19]] },
    tras: { z: 0.6, fora: [[0, 0.03], [1.08, 0.03], [1.08, 0.78], [1.02, 1.21], [0, 1.23]], furo: [[0.07, 0.8], [0.05, 1.165], [0.95, 1.15], [1.0, 0.8]], moldura: [[0.01, 0.8], [1.06, 0.8], [1.0, 1.19], [0.01, 1.21]] },
  };
  Object.entries(MOLDES).forEach(([nome, { z, fora, furo, moldura }]) => {
    const g = new T.Group(); g.position.set(l * 0.77, 0, z); cena.add(g);
    const dentroDaPorta = perfil([[0.02, 0.05], [1.08, 0.05], [1.08, 0.76], [0.02, 0.78]], 0.03);
    add(perfil(fora, 0.045, [furo]), m.lata, l * 0.02, 0, 0, g); add(dentroDaPorta, m.painelPorta, -l * 0.02, 0, 0, g);
    add(perfil(moldura, 0.01, [furo], 0.004), m.escuro, -l * 0.012, 0, 0, g);
    add(perfil(furo, 0.004, [], 0), m.vidro, 0, 0, 0, g);
    add(arredondada(0.03, 0.2, 0.92, 0.012), m.couroLiso, -l * 0.05, 0.58, 0.55, g); add(arredondada(0.08, 0.05, 0.5, 0.02), m.plastico, -l * 0.075, 0.47, 0.6, g); // couro e apoio de braço
    add(arredondada(0.05, 0.13, 0.7, 0.02), m.plastico, -l * 0.055, 0.16, 0.55, g);
    const alto = add(new T.CylinderGeometry(0.085, 0.085, 0.02, 32), m.escuro, -l * 0.045, 0.27, 0.2, g); alto.rotation.z = Math.PI / 2; const aro = add(new T.TorusGeometry(0.085, 0.006, 8, 36), m.metal, -l * 0.056, 0.27, 0.2, g); aro.rotation.y = Math.PI / 2;
    add(arredondada(0.02, 0.028, 0.13, 0.009), m.metal, -l * 0.075, 0.66, 0.3, g); add(arredondada(0.008, 0.055, 0.17, 0.003), m.escuro, -l * 0.067, 0.66, 0.3, g); // maçaneta
    const luzinha = add(arredondada(0.012, 0.05, 0.05, 0.005), M('#ff3b30', { emissive: '#ff2a1a', emissiveIntensity: 0.2 }), -l * 0.04, 0.12, 1.02, g);
    if (nome === 'frente') add(arredondada(0.18, 0.12, 0.08, 0.035), m.lata, l * 0.14, 0.86, 0.12, g).rotation.y = -l * 0.15;
    const alvo = new T.Mesh(new T.BoxGeometry(0.2, 1.2, 1.12), new T.MeshBasicMaterial({ visible: false })); alvo.position.set(0, 0.63, 0.55); alvo.userData.porta = nome; g.add(alvo);
    portas[nome] = { g, l, alvo, luzinha, t: 0 };
  });

  // ---------- luzes ----------
  const noite = new T.HemisphereLight('#7f9fe6', '#2d3a5e', 1.5), luar = new T.DirectionalLight('#a9c2ff', 0.75); luar.position.set(5, 9, -9); cena.add(noite, luar);
  const plafon = new T.Group(); plafon.position.set(-0.1, 1.24, 0.52); cena.add(plafon);
  add(arredondada(0.24, 0.03, 0.13, 0.012), m.escuro, 0, 0, 0, plafon, false); const lente = new T.Mesh(arredondada(0.19, 0.028, 0.09, 0.012), new T.MeshStandardMaterial({ color: '#dfe5ec', emissive: '#ffe2a0', emissiveIntensity: 0, roughness: 0.4 })); lente.position.y = -0.014; plafon.add(lente);
  const luz = new T.PointLight('#ffd592', 0, 9, 1.7); luz.position.set(-0.1, 1.1, 0.52); luz.castShadow = true; luz.shadow.mapSize.set(1024, 1024); luz.shadow.camera.near = 0.04; luz.shadow.camera.far = 9; luz.shadow.bias = -0.002; luz.shadow.normalBias = 0.012; luz.shadow.radius = 3; cena.add(luz);
  const volta = new T.PointLight('#ffcf90', 0, 2.6, 1.2); volta.position.set(0.7, 0.75, 0.5); cena.add(volta); // luz que rebate nos bancos
  const brilho = new T.Sprite(new T.SpriteMaterial({ map: tela(128, 128, (g) => { const f = g.createRadialGradient(64, 64, 0, 64, 64, 64); f.addColorStop(0, 'rgba(255,240,190,1)'); f.addColorStop(0.3, 'rgba(255,214,120,.4)'); f.addColorStop(1, 'rgba(255,200,90,0)'); g.fillStyle = f; g.fillRect(0, 0, 128, 128); }), blending: T.AdditiveBlending, depthWrite: false, depthTest: false, transparent: true, opacity: 0 })); brilho.scale.set(0.75, 0.42, 1); brilho.position.set(-0.1, 1.2, 0.52); cena.add(brilho);

  // clarão da luz no asfalto, do lado de fora de cada porta
  const clarao = tela(64, 128, (g, W, H) => { const f = g.createRadialGradient(W / 2, 0, 4, W / 2, 0, H); f.addColorStop(0, 'rgba(255,214,130,1)'); f.addColorStop(1, 'rgba(255,200,100,0)'); g.fillStyle = f; g.fillRect(0, 0, W, H); });
  Object.values(portas).forEach(p => { p.chao = new T.Mesh(new T.PlaneGeometry(1.5, 2.6), new T.MeshBasicMaterial({ map: clarao, transparent: true, opacity: 0, blending: T.AdditiveBlending, depthWrite: false })); p.chao.rotation.set(-Math.PI / 2, 0, Math.PI / 2); p.chao.position.set(-2.1, -0.3, p.g.position.z + 0.75); cena.add(p.chao); });
  // o fio que liga o sensor de cada porta à luz do teto: sobe pela coluna e atravessa o forro
  const fios = {};
  [['tras', 0.6, 0.56], ['frente', 0.44, 0.48]].forEach(([nome, z, zl]) => {
    const c = new T.CatmullRomCurve3([V(-0.69, 0.34, z), V(-0.69, 0.75, z), V(-0.68, 1.1, z), V(-0.62, 1.2, z), V(-0.4, 1.226, (z + zl) / 2), V(-0.2, 1.23, zl)]), mat = new T.MeshBasicMaterial({ color: '#3d5fae' });
    cena.add(new T.Mesh(new T.TubeGeometry(c, 60, 0.0085, 8), mat)); const sensor = new T.Mesh(new T.SphereGeometry(0.024, 16, 12), mat); sensor.position.copy(c.getPoint(0)); cena.add(sensor);
    const bolas = Array.from({ length: 7 }, () => { const b = new T.Mesh(new T.SphereGeometry(0.0165, 12, 10), new T.MeshBasicMaterial({ color: '#fff3b0' })); b.visible = false; cena.add(b); return b; });
    fios[nome] = { c, mat, bolas };
  });

  const raio = new T.Raycaster();
  const api = {
    portas, cabeca, rabo,
    tamanho(w, h, razao = 1) {
      render.setPixelRatio(Math.min(devicePixelRatio || 1, 1.5) * razao); render.setSize(w, h, false); cam.aspect = w / h;
      const empe = cam.aspect < 1.4; cam.fov = empe ? 67 : 47; cam.position.set(empe ? 1.32 : 1.2, 1.0, empe ? 0.55 : 0.5); cam.lookAt(-0.8, empe ? 0.5 : 0.7, empe ? 0.55 : 0.47); cam.updateProjectionMatrix();
    },
    porta(nome, t) { const p = portas[nome]; p.t = t; p.g.rotation.y = p.l * t * 1.15; p.luzinha.material.emissiveIntensity = t > 0.05 ? 2.2 : 0.2; render.shadowMap.needsUpdate = true; },
    energia(nome, on, fase) { const f = fios[nome]; f.mat.color.set(on ? '#ff8a00' : '#3d5fae'); f.bolas.forEach((b, i) => { b.visible = on; if (on) b.position.copy(f.c.getPointAt((i / f.bolas.length + fase) % 1)); }); },
    luz(v) { Object.values(portas).forEach(p => { p.chao.material.opacity = 0.6 * v * p.t; }); luz.intensity = 1.9 * v; volta.intensity = 0.7 * v; lente.material.emissiveIntensity = 3 * v; brilho.material.opacity = 0.85 * v; noite.color.set('#7f9fe6').lerp(new T.Color('#e8c79a'), v * 0.5); },
    desenha() { render.render(cena, cam); },
    toque(x, y) { raio.setFromCamera(new T.Vector2(x * 2 - 1, 1 - y * 2), cam); const a = raio.intersectObjects(Object.values(portas).map(p => p.alvo))[0]; return a ? a.object.userData.porta : null; },
    ponto(nome) { const p = portas[nome]; p.g.updateWorldMatrix(true, false); const v = V(-p.l * 0.08, 0.66, 0.3).applyMatrix4(p.g.matrixWorld).project(cam); return [(v.x + 1) / 2, (1 - v.y) / 2]; },
    solta() { cena.traverse(o => { o.geometry?.dispose(); }); render.dispose(); },
  };
  return api;
}

// ---------- vida: demonstra sozinha até o aluno assumir; depois é ele quem abre e fecha ----------
export function montarCarro3D(caixa, tocar) {
  const canvas = caixa.querySelector('canvas'), dedo = caixa.querySelector('.c3mao'), carro = criarCarro3D(canvas); // sem WebGL, o erro sobe e a cena desenhada entra no lugar
  const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const est = { tras: { t: 0, v: 0, alvo: 0 }, frente: { t: 0, v: 0, alvo: 0 } };
  let demo = !quieto, brilho = 0, acesa = false, rodando = false, antes = 0, fase = 0, lentos = 0, razao = 1, nitida = false, espera = 0;
  const abertas = () => Object.keys(est).filter(n => est[n].t > 0.1);
  function pintar() {
    Object.entries(est).forEach(([n, p]) => { if (carro.portas[n].t !== p.t) carro.porta(n, p.t); carro.energia(n, p.t > 0.1, fase); caixa.classList.toggle('ab-' + n, p.t > 0.1); });
    caixa.classList.toggle('ab-luz', brilho > 0.4); carro.luz(brilho); carro.desenha();
  }
  function quadro(agora) {
    if (!canvas.isConnected) { rodando = false; obs.disconnect(); carro.solta(); return; }
    const bruto = (agora - antes) / 1000, dt = Math.min(bruto, 0.05); antes = agora;
    // computador lento: desenha em resolução menor em vez de travar
    lentos = bruto > 0.06 ? lentos + 1 : Math.max(0, lentos - 1); if (lentos > 8 && razao > 0.5) { razao *= 0.7; lentos = 0; ajustar(); }
    let mexe = false;
    for (let k = 0; k < 3; k++) Object.values(est).forEach(p => {
      if (p.t === p.alvo && !p.v) return;
      p.v += ((p.alvo - p.t) * 38 - p.v * 9.5) * dt / 3; p.t += p.v * dt / 3;
      if (p.t < 0) { p.t = 0; p.v = 0; }
      if (Math.abs(p.alvo - p.t) < 0.002 && Math.abs(p.v) < 0.02) { p.t = p.alvo; p.v = 0; } else mexe = true;
    });
    const on = abertas().length > 0;
    if (on !== acesa) { acesa = on; espera = on ? 0.3 : 0; if (!demo) setTimeout(() => tocar(on ? 'liga' : 'desliga'), on ? 300 : 0); }
    espera = Math.max(0, espera - dt); const meta = acesa && !espera ? 1 : acesa ? brilho : 0;
    brilho = quieto ? meta : brilho + Math.sign(meta - brilho) * Math.min(Math.abs(meta - brilho), dt * 4.5);
    if (!quieto) { fase = (fase + dt * 0.38) % 1; carro.rabo.rotation.z = acesa ? Math.sin(agora / 70) * 0.5 : 0; const vira = est.tras.t * 0.5 - est.frente.t * 0.25; carro.cabeca.rotation.y += (vira - carro.cabeca.rotation.y) * dt * 5; }
    pintar();
    if (mexe || espera || brilho !== meta || (acesa && !quieto && razao === 1)) return requestAnimationFrame(quadro);
    rodando = false; if (razao < 1) { const baixa = razao; razao = 1; ajustar(); razao = baixa; nitida = true; } // parou: um quadro final em resolução cheia
  }
  const acordar = () => { if (!rodando) { if (nitida) { nitida = false; ajustar(); } rodando = true; antes = performance.now(); requestAnimationFrame(quadro); } };
  function ajustar() { const r = canvas.getBoundingClientRect(), w = canvas.offsetWidth || r.width, h = canvas.offsetHeight || r.height; if (w && h) { carro.tamanho(w, h, razao); pintar(); } }
  const mover = (n, abre) => { est[n].alvo = abre ? 1 : 0; if (quieto) { est[n].t = est[n].alvo; } caixa.querySelector(`[data-porta=${n}]`).setAttribute('aria-pressed', String(abre)); acordar(); };
  const pegar = n => { demo = false; dedo.style.opacity = 0; tocar('tecla'); mover(n, !est[n].alvo); };
  const onde = e => { const r = canvas.getBoundingClientRect(); return carro.toque((e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height); };
  canvas.addEventListener('click', e => { const n = onde(e); if (n) pegar(n); });
  canvas.addEventListener('pointermove', e => { canvas.style.cursor = onde(e) ? 'pointer' : 'default'; });
  caixa.querySelectorAll('[data-porta]').forEach(b => { b.addEventListener('click', () => pegar(b.dataset.porta)); b.addEventListener('keydown', e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); pegar(b.dataset.porta); } }); });
  const obs = new ResizeObserver(ajustar); obs.observe(canvas); ajustar(); caixa.classList.add('pronta');
  if (quieto) { mover('frente', true); return; }
  const ir = n => { const [x, y] = carro.ponto(n); dedo.style.left = x * 100 + '%'; dedo.style.top = y * 100 + '%'; dedo.style.opacity = 1; };
  const aperta = () => { dedo.classList.remove('aperta'); void dedo.offsetWidth; dedo.classList.add('aperta'); };
  const passos = [[1100, () => ir('frente')], [900, () => { aperta(); mover('frente', true); }], [450, () => { dedo.style.opacity = 0; }], [3200, () => mover('frente', false)], [1500, () => ir('tras')], [900, () => { aperta(); mover('tras', true); }], [450, () => { dedo.style.opacity = 0; }], [3200, () => mover('tras', false)]];
  let k = 0; const seguir = () => setTimeout(() => { if (!demo || !canvas.isConnected) return; passos[k][1](); k = (k + 1) % passos.length; seguir(); }, passos[k][0]); seguir();
}
