// Original vector artwork drawn in code; complements the files in assets/.
const ART = (() => {
  const f = v => +v.toFixed(1);
  const TAU = Math.PI * 2;
  const times = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('');
  const random = seed => () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const svg = (w, h, body) => `<svg viewBox="0 0 ${w} ${h}" aria-hidden="true" focusable="false">${body}</svg>`;

  const DEFS = `<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>
    <radialGradient id="petal" cx=".5" cy="1" r="1.05"><stop offset="0" stop-color="#c4a878"/><stop offset=".38" stop-color="#e6d6b8"/><stop offset=".72" stop-color="#faf4e8"/><stop offset="1" stop-color="#fffefb"/></radialGradient>
    <radialGradient id="petalIn" cx=".5" cy="1" r="1.05"><stop offset="0" stop-color="#b8935a"/><stop offset=".5" stop-color="#e8d2a8"/><stop offset="1" stop-color="#fff8ea"/></radialGradient>
    <linearGradient id="leaf" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#c3c3a2"/><stop offset="1" stop-color="#858a66"/></linearGradient>
    <radialGradient id="wax" cx=".36" cy=".28" r=".85"><stop offset="0" stop-color="#f3dc9f"/><stop offset=".4" stop-color="#d3a853"/><stop offset=".8" stop-color="#b0812f"/><stop offset="1" stop-color="#8f6521"/></radialGradient>
    <radialGradient id="pearl" cx=".34" cy=".3" r=".8"><stop offset="0" stop-color="#fff"/><stop offset=".55" stop-color="#f1e7d6"/><stop offset="1" stop-color="#bfa67c"/></radialGradient>
    <linearGradient id="wall" x1="0" y1="0" x2=".6" y2="1"><stop offset="0" stop-color="#e9dcc5"/><stop offset="1" stop-color="#b9a07a"/></linearGradient>
    <linearGradient id="suit" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7b6750"/><stop offset="1" stop-color="#4f4031"/></linearGradient>
    <linearGradient id="veil" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="#fff" stop-opacity=".45"/></linearGradient>
    <linearGradient id="sheen" x1="0" y1="0" x2="1" y2=".7"><stop offset="0" stop-color="#fff" stop-opacity=".34"/><stop offset=".35" stop-color="#fff" stop-opacity="0"/><stop offset=".55" stop-color="#fff" stop-opacity=".26"/><stop offset="1" stop-color="#000" stop-opacity=".12"/></linearGradient>
    <pattern id="mesh" width="9" height="9" patternUnits="userSpaceOnUse"><rect width="9" height="9" fill="#fff"/><circle cx="2.25" cy="2.25" r="2.05" fill="#000"/><circle cx="6.75" cy="6.75" r="2.05" fill="#000"/><circle cx="6.75" cy="2.25" r="1.3" fill="#000"/><circle cx="2.25" cy="6.75" r="1.3" fill="#000"/></pattern>
    <pattern id="weave" width="4" height="4" patternUnits="userSpaceOnUse"><path d="M0 1h4M0 3h4" stroke="#fff" stroke-opacity=".12"/><path d="M1 0v4M3 0v4" stroke="#000" stroke-opacity=".06"/></pattern>
  </defs></svg>`;

  const petalPath = (w, h, j) => `M0 0C${f(-w * .8)} ${f(-h * .08)} ${f(-w * 1.08)} ${f(-h * .84)} ${f(-w * .38)} ${f(-h * (.98 + j))}C${f(-w * .1)} ${f(-h * 1.04)} ${f(w * .12)} ${f(-h * (.95 + j))} ${f(w * .42)} ${f(-h * .98)}C${f(w * 1.08)} ${f(-h * .8)} ${f(w * .8)} ${f(-h * .08)} 0 0Z`;

  function rose(cx, cy, r, turn = 0, seed = 1) {
    const rnd = random(seed);
    const rings = [[7, 1, .56], [6, .86, .52], [6, .7, .46], [5, .55, .4], [5, .41, .32], [4, .28, .24], [3, .17, .16]];
    const petals = rings.map(([n, h, w], ring) => times(n, i => {
      const angle = f(i * 360 / n + ring * 29 + rnd() * 12);
      const d = petalPath(r * w, r * h * (.95 + rnd() * .1), rnd() * .05);
      return `<g transform="rotate(${angle})"><path d="${d}" transform="translate(0 ${f(-r * .025)}) scale(1.03)" fill="#80602f" opacity=".2"/><path d="${d}" fill="url(#${ring > 3 ? 'petalIn' : 'petal'})" stroke="#cdb68d" stroke-opacity=".45" stroke-width=".6"/></g>`;
    })).join('');
    return `<g transform="translate(${cx} ${cy}) rotate(${turn})">${petals}<path d="M${f(-r * .06)} 0a${f(r * .06)} ${f(r * .06)} 0 1 1 ${f(r * .08)} ${f(r * .05)}" fill="none" stroke="#a47d41" stroke-width="1"/></g>`;
  }

  function blossom(cx, cy, r, turn = 0) {
    return `<g transform="translate(${cx} ${cy}) rotate(${turn})">${times(5, i => `<g transform="rotate(${i * 72})"><path d="${petalPath(r * .52, r, .02)}" fill="url(#petal)" stroke="#cdb68d" stroke-opacity=".6" stroke-width=".6"/></g>`)}${times(9, i => `<circle cx="${f(Math.cos(i * TAU / 9) * r * .2)}" cy="${f(Math.sin(i * TAU / 9) * r * .2)}" r="${f(r * .05)}" fill="#b98d3f"/>`)}<circle r="${f(r * .11)}" fill="#d9b566"/></g>`;
  }

  function branch(x, y, length, angle, leaves = 6, size = 1) {
    const pair = i => {
      const t = (i + 1) / (leaves + .4), px = f(Math.sin(t * 2) * length * .07), py = f(-length * t), s = f(size * (1.15 - t * .5));
      const leaf = side => `<g transform="translate(${px} ${py}) rotate(${side * (62 - t * 22)}) scale(${s})"><path d="M0 0C-13-9-12-29 0-40C12-29 13-9 0 0Z" fill="url(#leaf)"/><path d="M0-2V-35" stroke="#eceace" stroke-opacity=".6" stroke-width=".8"/></g>`;
      return leaf(-1) + leaf(1);
    };
    return `<g transform="translate(${x} ${y}) rotate(${angle})"><path d="M0 0Q${f(length * .1)} ${f(-length * .5)} ${f(length * .05)} ${-length}" fill="none" stroke="#8b8a66" stroke-width="2"/>${times(leaves, pair)}</g>`;
  }

  function mist(x, y, length, angle, seed) {
    const rnd = random(seed);
    return `<g transform="translate(${x} ${y}) rotate(${angle})">${times(11, () => {
      const ex = f((rnd() - .5) * length * .75), ey = f(-length * (.5 + rnd() * .5)), r = f(3 + rnd() * 3);
      return `<path d="M0 0Q0 ${f(ey * .6)} ${ex} ${ey}" fill="none" stroke="#a5a07a" stroke-width=".9"/><circle cx="${ex}" cy="${ey}" r="${r}" fill="#fffdf6" stroke="#d3c19b" stroke-width=".7"/><circle cx="${ex}" cy="${ey}" r="1.1" fill="#c9a659"/>`;
    })}</g>`;
  }

  function lace() {
    const W = 400, H = 520, step = 32;
    const edge = [];
    for (let x = 24; x <= W - 24; x += step) edge.push([x + 0, 22], [x, H - 22]);
    for (let y = 24; y <= H - 24; y += step) edge.push([22, y], [W - 22, y]);
    const motif = (x, y, s, turn) => `<g transform="translate(${x} ${y}) rotate(${turn}) scale(${s})">
      <path d="M0 0C30 40 70 34 82 6M0 0C-30-40-70-34-82-6M58 32c14 14 30 12 38 0M-58-32c-14-14-30-12-38 0" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
      ${times(3, i => `<ellipse cx="${34 + i * 22}" cy="${44 - i * 14}" rx="10" ry="5.5" transform="rotate(${38 - i * 46} ${34 + i * 22} ${44 - i * 14})" fill="#fff"/><ellipse cx="${-34 - i * 22}" cy="${-44 + i * 14}" rx="10" ry="5.5" transform="rotate(${38 - i * 46} ${-34 - i * 22} ${-44 + i * 14})" fill="#fff"/>`)}
      ${times(8, i => `<g transform="rotate(${i * 45})"><path d="M0 0C-15-10-13-33 0-37C13-33 15-10 0 0Z" fill="#fff"/><path d="M0-13V-28" stroke="#000" stroke-width="2.6" stroke-linecap="round"/></g>`)}<circle r="8" fill="#fff"/><circle r="3.6" fill="#000"/></g>`;
    return svg(W, H, `<mask id="laceM"><rect x="22" y="22" width="${W - 44}" height="${H - 44}" fill="#fff"/>${edge.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="18" fill="#fff"/>`).join('')}
      ${edge.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="#000"/><circle cx="${x}" cy="${y}" r="3.4" fill="#fff"/>`).join('')}
      <rect x="54" y="54" width="${W - 108}" height="${H - 108}" fill="url(#mesh)"/>
      <rect x="47" y="47" width="${W - 94}" height="${H - 94}" fill="none" stroke="#000" stroke-width="3" stroke-dasharray="3 6"/>
      ${motif(130, 130, .95, 12)}${motif(290, 220, 1, 70)}${motif(125, 310, .95, -38)}${motif(285, 400, 1, 14)}</mask>
      <rect width="${W}" height="${H}" fill="#fffcf4" mask="url(#laceM)"/>`);
  }

  function couple() {
    return svg(240, 290, `<rect width="240" height="290" fill="url(#wall)"/><path d="M42 290V120a78 78 0 0 1 156 0V290Z" fill="#f8f0df"/><path d="M54 290V122a66 66 0 0 1 132 0V290Z" fill="#fffaf0"/>
      <path d="M54 222C90 208 150 212 186 226V290H54Z" fill="#ddceb0"/>
      ${branch(34, 292, 150, 4, 7, .8)}${branch(208, 292, 140, -6, 7, .8)}
      <g><path d="M88 132h16v18H88Z" fill="#c79f78"/><path d="M50 290C50 214 48 164 62 154C74 146 86 146 96 143C107 146 118 146 128 154C140 166 138 220 136 290Z" fill="url(#suit)"/><path d="M96 145V290" stroke="#40331f" stroke-opacity=".35"/><path d="M84 145q12 8 24 0l-2-6H86Z" fill="#fffaf0"/>
      <path d="M77 116c-2-18 7-27 19-27s21 9 19 27c-1 13-9 21-19 21s-18-8-19-21Z" fill="#5b4632"/><path d="M76 114q-4 4 1 11M116 114q4 4-1 11" stroke="#c79f78" stroke-width="4" stroke-linecap="round"/></g>
      <g><path d="M143 138h12v18h-12Z" fill="#d6b08a"/><path d="M125 166C132 156 142 154 149 153C158 154 168 156 174 166C178 186 170 204 168 214C182 240 194 266 198 290H112C118 262 126 236 132 214C128 200 122 184 125 166Z" fill="#fffdf8"/><path d="M125 166C132 156 142 154 149 153C158 154 168 156 174 166L170 178Q149 194 129 178Z" fill="#dcb892"/>
      <path d="M131 122c-1-16 8-23 18-23s19 7 18 23c-1 12-8 19-18 19s-17-7-18-19Z" fill="#8a6540"/><circle cx="149" cy="121" r="11" fill="#7a5735"/><path d="M142 121a7 7 0 1 1 8 7" fill="none" stroke="#a67d50" stroke-width="1.600"/>
      <path d="M133 112C120 160 108 226 102 290H208C200 220 180 160 165 112Q149 100 133 112Z" fill="url(#veil)"/><path d="M137 130C130 190 126 240 124 290M149 134V290M161 130C172 190 180 240 184 290" fill="none" stroke="#e2d2b4" stroke-opacity=".7"/>
      ${blossom(134, 112, 8)}${blossom(146, 106, 9, 20)}${blossom(159, 110, 8, 40)}</g>
      <rect width="240" height="290" fill="#b98d3f" opacity=".07"/>`);
  }

  function garden() {
    const rnd = random(5);
    const arch = Array.from({ length: 15 }, (_, i) => { const t = Math.PI + (i / 14) * Math.PI; return [f(100 + Math.cos(t) * 58), f(98 + Math.sin(t) * 66)]; });
    return svg(200, 200, `<rect width="200" height="200" fill="url(#wall)"/><rect width="200" height="140" fill="#f4ead6"/><circle cx="100" cy="112" r="46" fill="#fffaf0"/><path d="M0 142Q100 122 200 142V200H0Z" fill="#c9be98"/><path d="M88 134H112L146 200H54Z" fill="#fffaf0"/>
      <path d="M42 156V98a58 66 0 0 1 116 0v58" fill="none" stroke="#b98d3f" stroke-width="3"/>
      ${arch.map(([x, y], i) => branch(x, y, 26, i * 26 - 180, 2, .42)).join('')}${arch.map(([x, y], i) => rose(x, y, f(9 + rnd() * 5), i * 40, i + 3)).join('')}
      ${rose(40, 150, 13, 0, 4)}${rose(54, 160, 10, 40, 6)}${rose(160, 150, 13, 10, 7)}${rose(146, 160, 10, 80, 8)}`);
  }

  const bouquetA = () => svg(400, 400, `${branch(200, 210, 185, -62, 8, 1.15)}${branch(205, 205, 190, 18, 8, 1.1)}${branch(210, 220, 180, 118, 8, 1.1)}${branch(190, 220, 160, 190, 7, 1.1)}${mist(200, 200, 180, 60, 3)}${mist(200, 210, 185, -20, 8)}${mist(195, 220, 165, 150, 9)}
    ${rose(262, 150, 66, 20, 21)}${rose(140, 262, 62, 80, 22)}${blossom(290, 252, 42, 12)}${blossom(128, 132, 40, 40)}${rose(196, 206, 84, 0, 23)}${blossom(232, 304, 32, 8)}`);
  const bouquetB = () => svg(400, 400, `${branch(210, 200, 185, -38, 8, 1.1)}${branch(190, 210, 185, -118, 8, 1.15)}${branch(210, 210, 175, 60, 7, 1.1)}${mist(200, 200, 190, -80, 13)}${mist(200, 200, 180, 10, 14)}
    ${rose(150, 160, 62, 10, 31)}${rose(272, 262, 64, 50, 32)}${blossom(262, 142, 42, 30)}${rose(176, 268, 74, 0, 33)}${blossom(98, 240, 30)}${blossom(222, 200, 30, 50)}`);
  const sprig = () => svg(160, 320, `${branch(80, 310, 285, 0, 10, 1)}${mist(78, 200, 150, -12, 40)}`);

  const pearls = () => svg(300, 120, `<path d="M8 20C60 130 150 110 180 60S270 10 292 70" fill="none" stroke="#c9ab6b"/>${times(30, i => {
    const t = i / 29, u = t < .55 ? t / .55 : (t - .55) / .45;
    const b = t < .55 ? [[8, 20], [60, 130], [150, 110], [180, 60]] : [[180, 60], [210, 10], [270, 10], [292, 70]];
    const at = k => f((1 - u) ** 3 * b[0][k] + 3 * (1 - u) ** 2 * u * b[1][k] + 3 * (1 - u) * u * u * b[2][k] + u ** 3 * b[3][k]);
    return `<circle cx="${at(0)}" cy="${at(1)}" r="5.6" fill="url(#pearl)"/>`;
  })}`);

  const map = () => svg(400, 280, `<rect width="400" height="280" fill="#efe5d1"/>
    <path d="M-10 60C60 80 80 150 60 290H150C160 190 140 80 60-10H-10Z" fill="#d5dcd6"/>
    <g fill="#d3d2b0"><path d="M190 24h74v50h-66Z"/><path d="M316 178l70-10v66h-78Z"/></g>
    <g fill="none" stroke="#fffcf5" stroke-width="11"><path d="M120-10C190 90 200 190 180 290M150 110H410M176 200C260 190 330 160 410 140M284-10V290M350-10L330 290"/></g>
    <g fill="none" stroke="#fffcf5" stroke-width="5"><path d="M160 66H410M184 154H410M190 244H410M230-10V290"/><path d="M10 130L176 160" stroke-width="9"/></g>
    <path d="M10 130L176 160Q186 158 230 154H262" fill="none" stroke="#a87c30" stroke-width="3" stroke-dasharray="2 8" stroke-linecap="round"/>
    <g transform="translate(266 128)"><ellipse cy="28" rx="14" ry="4" fill="#5b3f12" opacity=".25"/><path d="M0 28C-34-2-31-30-13-30C-5-30 0-24 0-18C0-24 5-30 13-30C31-30 34-2 0 28Z" fill="url(#wax)" stroke="#8b6220"/></g>`);

  const swatch = color => {
    const top = times(20, i => `L${i * 6 + 6} ${i % 2 ? 5 : 1}`), right = times(24, i => `L${i % 2 ? 125 : 121} ${i * 6 + 11}`);
    const bottom = times(20, i => `L${114 - i * 6 + 6} ${i % 2 ? 149 : 153}`), left = times(24, i => `L${i % 2 ? 1 : 5} ${143 - i * 6}`);
    const d = `M5 5${top}${right}${bottom}${left}Z`;
    return svg(126, 154, `<path d="${d}" fill="${color}"/><path d="${d}" fill="url(#weave)"/><path d="${d}" fill="url(#sheen)"/>`);
  };
  return { DEFS, lace, couple, garden, bouquetA, bouquetB, sprig, pearls, map, swatch };
})();
