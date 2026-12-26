/* رسم ورقة شدّة (SVG) + الأسماء بالعربي/الإنكليزي. الرمز: 2S، 10H، QD، AC … */
(function () {
  const SUIT = {
    S: { s: '♠', red: false, ar: 'البستونة', arP: 'بستوني', en: 'Spades' },
    H: { s: '♥', red: true, ar: 'الكبّة', arP: 'كبّة', en: 'Hearts' },
    D: { s: '♦', red: true, ar: 'الديناري', arP: 'ديناري', en: 'Diamonds' },
    C: { s: '♣', red: false, ar: 'السباتي', arP: 'سباتي', en: 'Clubs' }
  };
  const VAL = { A: ['آس', 'Ace'], 2: ['2', 'Two'], 3: ['3', 'Three'], 4: ['4', 'Four'], 5: ['5', 'Five'], 6: ['6', 'Six'], 7: ['7', 'Seven'], 8: ['8', 'Eight'], 9: ['9', 'Nine'], 10: ['10', 'Ten'], J: ['الشبّ', 'Jack'], Q: ['البنت', 'Queen'], K: ['الختيار', 'King'] };
  const PIPS = {
    1: [[.5, .5]], 2: [[.5, 0], [.5, 1]], 3: [[.5, 0], [.5, .5], [.5, 1]],
    4: [[0, 0], [1, 0], [0, 1], [1, 1]], 5: [[0, 0], [1, 0], [.5, .5], [0, 1], [1, 1]],
    6: [[0, 0], [1, 0], [0, .5], [1, .5], [0, 1], [1, 1]],
    7: [[0, 0], [1, 0], [.5, .25], [0, .5], [1, .5], [0, 1], [1, 1]],
    8: [[0, 0], [1, 0], [.5, .25], [0, .5], [1, .5], [.5, .75], [0, 1], [1, 1]],
    9: [[0, 0], [1, 0], [0, 1 / 3], [1, 1 / 3], [.5, .5], [0, 2 / 3], [1, 2 / 3], [0, 1], [1, 1]],
    10: [[0, 0], [1, 0], [.5, 1 / 6], [0, 1 / 3], [1, 1 / 3], [0, 2 / 3], [1, 2 / 3], [.5, 5 / 6], [0, 1], [1, 1]]
  };
  function parse(code) { code = String(code || '2S').toUpperCase().trim(); if (code === 'JK') return { v: 'JK', s: 'JK' }; const s = code.slice(-1), v = code.slice(0, -1); return SUIT[s] && VAL[v] ? { v, s } : { v: '2', s: 'S' } }
  function name(code, lang) { if (parse(code).v === 'JK') return lang === 'en' ? 'Joker' : 'الجوكر'; const c = parse(code), su = SUIT[c.s], va = VAL[c.v]; return lang === 'en' ? va[1] + ' of ' + su.en : va[0] + ' ' + su.ar }
  function svg(code) {
    if (parse(code).v === 'JK') return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 250 350"><rect x="2" y="2" width="246" height="346" rx="18" fill="#fff" stroke="#ccc" stroke-width="2"/>
<text x="20" y="44" font-size="26" font-weight="900" fill="#d0102a" font-family="Georgia,serif">J</text><text x="230" y="326" font-size="26" font-weight="900" fill="#d0102a" font-family="Georgia,serif" text-anchor="end">J</text>
<text x="125" y="165" font-size="120" text-anchor="middle" dominant-baseline="central">🃏</text>
<text x="125" y="270" font-size="34" font-weight="900" text-anchor="middle" fill="#d0102a" font-family="Georgia,serif">JOKER</text></svg>`;
    const c = parse(code), su = SUIT[c.s], col = su.red ? '#d0102a' : '#111';
    const corner = c.v;
    let body = '';
    const n = c.v === 'A' ? 1 : +c.v;
    if (n >= 1 && n <= 10) {
      const x0 = 70, x1 = 180, y0 = 70, y1 = 280, fs = n === 1 ? 150 : n <= 3 ? 72 : 52;
      PIPS[n].forEach(([px, py]) => {
        const x = x0 + (x1 - x0) * px, y = y0 + (y1 - y0) * py, rot = py > .5 ? ` transform="rotate(180 ${x} ${y})"` : '';
        body += `<text x="${x}" y="${y}" font-size="${fs}" text-anchor="middle" dominant-baseline="central" fill="${col}"${rot}>${su.s}</text>`;
      });
    } else {
      body = `<rect x="52" y="62" width="146" height="226" rx="10" fill="none" stroke="${col}" stroke-width="3"/>
<text x="125" y="160" font-size="110" font-weight="900" text-anchor="middle" dominant-baseline="central" fill="${col}" font-family="Georgia,serif">${c.v}</text>
<text x="125" y="245" font-size="60" text-anchor="middle" dominant-baseline="central" fill="${col}">${su.s}</text>`;
    }
    const cr = (x, y, r) => `<g transform="translate(${x} ${y}) rotate(${r})"><text x="0" y="0" font-size="34" font-weight="800" text-anchor="middle" fill="${col}" font-family="Georgia,serif">${corner}</text><text x="0" y="34" font-size="30" text-anchor="middle" fill="${col}">${su.s}</text></g>`;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 250 350"><rect x="2" y="2" width="246" height="346" rx="18" fill="#fff" stroke="#ccc" stroke-width="2"/>${cr(28, 40, 0)}${cr(222, 310, 180)}${body}</svg>`;
  }
  window.Card = { svg, name, parse, SUIT, VAL };
})();
