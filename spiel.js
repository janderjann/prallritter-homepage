// Kleines Probespiel auf der Startseite. Zeichnungen: daten.js (wird von quelle/bauen.js erzeugt).
{
const $ = s => document.querySelector(s);
const ink = '#2b1d2a';
const el = (x, y, rx, ry, c, e = '') => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" ${e}/>`;
const L = (d, c, w, x = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
const rnd = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
const ort = (x, y, s, i) => `<g transform="translate(${x} ${y}) scale(${s})">${i}</g>`;
const stern = (x, y, r, c = '#fff', w = 6) => `<polygon fill="${c}" stroke="${ink}" stroke-width="${w}" stroke-linejoin="round" points="${Array.from({ length: 16 }, (_, i) => { const a = i * Math.PI / 8 + .2, q = i % 2 ? r * .45 : r; return (x + Math.cos(a) * q).toFixed(1) + ',' + (y + Math.sin(a) * q).toFixed(1); }).join(' ')}"/>`;
const kugel = (x, y, r, gold) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${gold ? '#ffd21f' : '#ff5a3c'}" stroke="${ink}" stroke-width="${r * .34}"/><circle cx="${x - r * .3}" cy="${y - r * .3}" r="${r * .3}" fill="#fff" opacity=".8"/>`;
const bogen = (x, y, r, a0, a1, d = 1) => { const p = a => (x + Math.cos(a) * r).toFixed(1) + ' ' + (y + Math.sin(a) * r).toFixed(1), D = `M${p(a0)} A${r} ${r} 0 0 1 ${p(a1)}`; return [[ink, 21], ['#ffcf2e', 13], ['#fffbe0', 5]].map(([c, w]) => `<path d="${D}" fill="none" stroke="${c}" stroke-width="${w * d}" stroke-linecap="round"/>`).join(''); };
// Probespiel: nur links und rechts, gleiche Abprall-Formel wie im Spiel: v' = v - 2(v·n)n
const S = $('#feld'), ruhig = matchMedia('(prefers-reduced-motion:reduce)').matches, ARTEN = ['schuetze', 'hexer', 'sprueher', 'salve', 'splitter', 'schildtraeger'];
let W, Hh, g, hx, hy, zx, foes = [], bs = [], fx = [], kette = 0, best = 0, aua = 0, froh = 0, selbst = true, an = !ruhig, letzte = 0, puls = 0, nr = 0;
const bau = () => {
  const w = S.clientWidth, h = S.clientHeight; if (!w || !h) return; const alt = W; W = w; Hh = h; S.setAttribute('viewBox', `0 0 ${w} ${h}`);
  g = Math.min(w * .26, h * .25, 150); const m = w > 760 ? w * .07 : 12, bo = h - 34; hy = h - 34 - g * .62 - (h > 420 ? 40 : 26); hx = alt ? hx * w / alt : w * .5; zx = hx;
  let deko = ''; const q = rnd(9);
  for (let i = 0; i < 9; i++) deko += el(m + 82 + q() * (w - 2 * m - 164), 40 + q() * (h - 130), 70, 34, '#97cf74');
  S.innerHTML = `<g>${[.1, .5, .9].map((a, i) => L(`M${w * a - 30} ${h - 12 - i % 2 * 6} q14 -10 28 0 t28 0`, '#86d3f2', 5)).join('')}</g>` +
    `<path d="M${m} 40 Q${m} 8 ${m + 40} 6 Q${w / 2} -6 ${w - m - 40} 6 Q${w - m} 8 ${w - m} 40 V${bo - 30} Q${w - m} ${bo + 14} ${w - m - 50} ${bo + 16} Q${w / 2} ${bo + 26} ${m + 50} ${bo + 16} Q${m} ${bo + 14} ${m} ${bo - 30}Z" fill="#b9793f" stroke="${ink}" stroke-width="6"/>` +
    `<path d="M${m} 40 Q${m} 8 ${m + 40} 6 Q${w / 2} -6 ${w - m - 40} 6 Q${w - m} 8 ${w - m} 40 V${bo - 46} Q${w - m} ${bo - 6} ${w - m - 50} ${bo - 4} Q${w / 2} ${bo + 6} ${m + 50} ${bo - 4} Q${m} ${bo - 6} ${m} ${bo - 46}Z" fill="#a5d982" stroke="${ink}" stroke-width="6"/>${deko}` +
    (w > 760 && h > 340 ? [[m + 80, h * .62], [w - m - 80, h * .66]].map(([x, y]) => ort(x, y, 1.25, BILD.baum)).join('') : '') + (w > 1000 ? ort(m + 190, h * .8, 1.2, BILD.stumpf) + ort(w - m - 200, h * .84, 1.2, BILD.fass) : '') + '<g id="lg"></g><g id="hg"></g><g id="kg"></g>';
  const n = w > 1000 ? 5 : w > 600 ? 4 : 3; foes = Array.from({ length: n }, (_, i) => ({ i, k: ARTEN[i], x: w * (.2 + .6 * i / (n - 1)), y: g * (i % 2 ? .5 : .72), t: .5 + i * .75, tot: 0 }));
  if (n == 3) foes[1].y = g * .55; bs = []; fx = []; foes.forEach(zeichne);
  $('#hg').innerHTML = `<ellipse cy="${g * .46}" rx="${g * .36}" ry="${g * .1}" fill="#0003"/><svg id="hs" x="${-g / 2}" y="${-g * .55}" width="${g}" height="${g * 1.1}" viewBox="0 -20 200 220" overflow="visible">${BILD.ritter}</svg><g id="ba"></g>`;
};
const zeichne = f => { let e = document.getElementById('f' + f.i); if (!e) { e = document.createElementNS('http://www.w3.org/2000/svg', 'g'); e.id = 'f' + f.i; $('#lg').append(e); } const fl = f.x > W / 2; e.innerHTML = `<ellipse cy="${g * .36}" rx="${g * .34}" ry="${g * .09}" fill="#0003"/><g class="k"><svg x="${-g / 2}" y="${-g * .435}" width="${g}" height="${g * .87}" viewBox="-14 -14 244 212" overflow="visible">${fl ? `<g transform="translate(216 0) scale(-1 1)">${BILD.gegner[f.k]}</g>` : BILD.gegner[f.k]}</svg></g>`; f.e = e; };
const R = () => g * .74, BW = 1.02;
const schuss = f => { const v = Math.min(300, Hh * .5) * (1 + Math.min(.5, kette * .04)), d = Math.hypot(hx - f.x, hy - f.y), y = f.y + g * .2; bs.push({ x: f.x, y, vx: (hx - f.x) / d * v, vy: (hy - f.y) / d * v, gold: 0 }); f.puls = 1; };
const schritt = dt => {
  if (selbst) { const b = bs.filter(b => !b.gold && b.vy > 0 && b.y < hy).sort((a, c) => (hy - a.y) / a.vy - (hy - c.y) / c.vy)[0]; zx = b ? b.x + b.vx * (hy - b.y) / b.vy + Math.sin(nr) * g * .16 : zx; }
  zx = Math.max(g * .6, Math.min(W - g * .6, zx)); hx += Math.max(-900 * dt, Math.min(900 * dt, (zx - hx) * Math.min(1, dt * (selbst ? 7 : 22))));
  for (const f of foes) { f.puls = Math.max(0, (f.puls || 0) - dt * 5); if (f.tot > 0) { f.tot -= dt; if (f.tot <= 0) { f.k = ARTEN[(ARTEN.indexOf(f.k) + 2 + nr % 3) % ARTEN.length]; zeichne(f); f.t = .8 + Math.random(); f.neu = 1; } continue; } f.neu = Math.max(0, (f.neu || 0) - dt * 4); if ((f.t -= dt) < 0) { schuss(f); f.t = (W > 760 ? 3.2 : 2.6) + Math.random() * 1.4; } }
  for (const b of bs) { b.x += b.vx * dt; b.y += b.vy * dt; const dx = b.x - hx, dy = b.y - hy, d = Math.hypot(dx, dy);
    if (!b.gold) { const nx = dx / d, ny = dy / d, vn = b.vx * nx + b.vy * ny;
      if (d < R() + 8 && d > R() - 26 && vn < 0 && Math.abs(Math.atan2(dx, -dy)) < BW) { b.vx = (b.vx - 2 * vn * nx) * 1.5; b.vy = (b.vy - 2 * vn * ny) * 1.5; b.gold = 1; puls = 1; nr++; fx.push({ x: b.x, y: b.y, t: 0, s: 1 }); }
      else if (d < g * .3) { b.weg = 1; aua = .8; kette = 0; } }
    else for (const f of foes) if (f.tot <= 0 && Math.hypot(b.x - f.x, b.y - f.y) < g * .42) { f.tot = 1.3; b.weg = 1; kette++; best = Math.max(best, kette); froh = .6; fx.push({ x: f.x, y: f.y, t: 0, s: 1.7, z: kette }); break; }
    if (b.x < -40 || b.x > W + 40 || b.y < -60 || b.y > Hh + 40) b.weg = 1; }
  bs = bs.filter(b => !b.weg); fx.forEach(e => e.t += dt * 2.2); fx = fx.filter(e => e.t < 1); aua = Math.max(0, aua - dt); froh = Math.max(0, froh - dt); puls = Math.max(0, puls - dt * 5);
};
const mal = t => {
  foes.forEach(f => { f.e.style.display = f.tot > 0 ? 'none' : ''; f.e.setAttribute('transform', `translate(${f.x.toFixed(1)} ${f.y.toFixed(1)}) scale(${(1 + f.puls * .1 - f.neu * .6).toFixed(3)} ${(1 - f.puls * .12 - f.neu * .6 + Math.sin(t / 260 + f.i) * .018).toFixed(3)})`); });
  $('#hg').setAttribute('transform', `translate(${hx.toFixed(1)} ${hy.toFixed(1)})`); $('#hs').setAttribute('class', aua ? 'aua' : froh ? 'froh' : ''); $('#ba').innerHTML = bogen(0, 0, R() + puls * 7, -Math.PI / 2 - BW, -Math.PI / 2 + BW, g / 130);
  const r = g * .085; let s = bs.map(b => { const v = Math.hypot(b.vx, b.vy), l = g * (b.gold ? 1 : .4); return [[b.gold ? '#8ff0ffcc' : '#ff5a3c55', r * 1.5]].concat(b.gold ? [['#fff', r * .6]] : []).map(([c, d]) => L(`M${b.x - b.vx / v * l} ${b.y - b.vy / v * l} L${b.x} ${b.y}`, c, d)).join('') + kugel(b.x, b.y, r, b.gold); }).join('');
  s += fx.map(e => `<g opacity="${1 - e.t ** 3}">${stern(e.x, e.y, g * .3 * e.s * (.4 + e.t * .6), e.z ? '#ffd21f' : '#fff', 4)}${e.z ? `<text x="${e.x}" y="${e.y + g * .1 - e.t * 26}" text-anchor="middle" font-family="Lilita" font-size="${g * .32}" fill="#fff" stroke="${ink}" stroke-width="7" stroke-linejoin="round" paint-order="stroke">x${e.z}</text>` : ''}</g>`).join('');
  $('#kg').innerHTML = s;
};
const text = () => { $('#tipp').textContent = selbst ? 'Zieh den Ritter nach links und rechts' : kette > 1 ? `Kette x${kette}, dein Rekord: ${best}` : best > 1 ? `Dein Rekord: Kette x${best}` : 'Lenk die Kugeln zurück!'; };
let sicht = true; new IntersectionObserver(e => { sicht = e[0].isIntersecting; }).observe(S);
const lauf = t => { const dt = Math.min(.04, (t - letzte) / 1000 || 0); letzte = t; if (sicht && W) { if (an) schritt(dt); mal(t); text(); } requestAnimationFrame(lauf); };
const start = () => { if (selbst) { selbst = false; an = true; kette = 0; best = 0; } };
let halt = null;
S.addEventListener('pointerdown', e => { halt = [e.clientX, hx]; start(); zx = e.pointerType == 'mouse' ? e.offsetX : hx; });
addEventListener('pointermove', e => { if (halt) zx = halt[1] + (e.clientX - halt[0]) * 1.25; else if (e.pointerType == 'mouse' && e.target.closest?.('#feld') && !selbst) zx = e.clientX - S.getBoundingClientRect().left; });
for (const k of ['pointerup', 'pointercancel']) addEventListener(k, () => halt = null);
S.addEventListener('keydown', e => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d) { e.preventDefault(); start(); zx = hx + d * g * .8; } });
const groesse = new ResizeObserver(bau); groesse.observe(S); bau(); for (let i = 0; i < 40; i++) schritt(.05); requestAnimationFrame(lauf);
}
