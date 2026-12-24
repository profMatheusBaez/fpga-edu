// Ferramentas das cenas em 3D (carro3d.js e campainha3d.js): texturas desenhadas na hora e formas com cantos macios.
import * as T from './lib/three.module.min.js';

export const rnd = (s => () => (s = (s * 16807) % 2147483647) / 2147483647)(7);
export const V = (...a) => new T.Vector3(...a);

// ---------- texturas desenhadas na hora ----------
export function tela(w, h, pinta, repete) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; pinta(c.getContext('2d'), w, h);
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4;
  if (repete) { t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(...repete); }
  return t;
}
export const granulado = (base, forca, w = 256) => (g, W, H) => { g.fillStyle = base; g.fillRect(0, 0, W, H); for (let i = 0; i < W * H / 6; i++) { const v = rnd() > 0.5 ? 255 : 0; g.fillStyle = `rgba(${v},${v},${v},${rnd() * forca})`; g.fillRect(rnd() * W, rnd() * H, 2, 2); } };

// ---------- formas ----------
// normais suaves nas curvas e quina viva nos ângulos fortes
export function suave(g, quina = 0.75) {
  const p = g.attributes.position, n = p.count, faces = [], por = new Map(), a = V(), b = V(), c = V();
  for (let i = 0; i < n; i += 3) { a.fromBufferAttribute(p, i); b.fromBufferAttribute(p, i + 1); c.fromBufferAttribute(p, i + 2); faces.push(b.clone().sub(a).cross(c.clone().sub(a))); for (let k = 0; k < 3; k++) { const ch = [p.getX(i + k), p.getY(i + k), p.getZ(i + k)].map(v => Math.round(v * 2e4)).join(); por.has(ch) ? por.get(ch).push(i / 3) : por.set(ch, [i / 3]); } }
  const un = faces.map(f => f.clone().normalize()), saida = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { const f = i / 3 | 0, ch = [p.getX(i), p.getY(i), p.getZ(i)].map(v => Math.round(v * 2e4)).join(), t = V(); por.get(ch).forEach(j => { if (un[j].dot(un[f]) > quina) t.add(faces[j]); }); t.normalize(); saida.set([t.x, t.y, t.z], i * 3); }
  g.setAttribute('normal', new T.BufferAttribute(saida, 3)); return g;
}
export function arredondada(w, h, p, r) { // caixa com cantos macios, centrada
  const b = Math.min(r, p / 2 - 0.001), W = w / 2 - b, H = h / 2 - b, q = Math.min(r, W, H), s = new T.Shape();
  s.moveTo(-W + q, -H); s.lineTo(W - q, -H); s.quadraticCurveTo(W, -H, W, -H + q); s.lineTo(W, H - q); s.quadraticCurveTo(W, H, W - q, H); s.lineTo(-W + q, H); s.quadraticCurveTo(-W, H, -W, H - q); s.lineTo(-W, -H + q); s.quadraticCurveTo(-W, -H, -W + q, -H);
  const g = new T.ExtrudeGeometry(s, { depth: p - 2 * b, bevelEnabled: true, bevelSize: b, bevelThickness: b, bevelSegments: 5, curveSegments: 6 });
  g.translate(0, 0, -(p / 2 - b)); return suave(g);
}
export const perfil = (pts, espessura, furos = [], chanfro = 0.008) => { // desenho lateral (z,y) com espessura em x
  const s = new T.Shape(pts.map(p => new T.Vector2(...p))); furos.forEach(f => s.holes.push(new T.Path(f.map(p => new T.Vector2(...p)))));
  const g = new T.ExtrudeGeometry(s, { depth: espessura, bevelEnabled: chanfro > 0, bevelSize: chanfro, bevelThickness: chanfro, bevelSegments: 2 });
  g.rotateY(-Math.PI / 2); g.translate(espessura / 2, 0, 0); return suave(g, 0.85); // z do desenho vira z do mundo
};
export const tubo = (pts, r, fechado = false, n = 40) => new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p => V(...p)), fechado), n, r, 10, fechado);
