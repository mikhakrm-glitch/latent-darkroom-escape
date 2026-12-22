// Palette, gradients, ink patterns and SVG builders for the red-lit engraving look.

const FONT = {
  serif: "'IM Fell English', Georgia, 'Times New Roman', serif",
  sc: "'IM Fell English SC', 'IM Fell English', Georgia, serif",
  type: "'Special Elite', 'Courier New', Courier, monospace",
};

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function label(x, y, str, opts = {}) {
  const { size = 10, fill = C.cream, font = 'type', anchor = 'middle', spacing = 0, opacity = 1, rotate = null, style = '' } = opts;
  const rot = rotate === null ? '' : ` transform="rotate(${rotate} ${x} ${y})"`;
  return `<text x="${x}" y="${y}" font-family="${FONT[font]}" font-size="${size}" fill="${fill}" text-anchor="${anchor}" letter-spacing="${spacing}" opacity="${opacity}" style="${style}"${rot}>${esc(str)}</text>`;
}

export function glintFrame(x, y, w, h, r = 12) {
  return `<g class="glint"><rect class="glint-frame" x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/></g>`;
}

export function glintOval(cx, cy, rx, ry) {
  return `<g class="glint"><ellipse class="glint-frame" cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"/></g>`;
}

export function glintDot(x, y, r = 3.2) {
  return `<g class="glint"><circle class="glint-dot" cx="${x}" cy="${y}" r="${r}"/><circle cx="${x}" cy="${y}" r="${r * 2.6}" fill="rgba(255,225,160,.25)"/></g>`;
}

export function rivets(x1, y, x2, step, r = 2.2, fill = '#7b5322') {
  let out = '';
  for (let x = x1; x <= x2; x += step) out += `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
  return out;
}

