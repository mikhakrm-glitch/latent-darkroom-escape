// The red wax pencil from the apron's pocket: teaches why red ink vanishes under the red lamp
// but survives on photographic paper — the rule that explains the whole room.
export function pencilView() {
  return {
    title: 'Red Wax Pencil',
    sub: 'A stub of red wax pencil from the apron’s pocket. M. used pencils like this.',
    panelClass: 'panel-plate',
    html: `
<svg viewBox="0 0 560 340" width="510" role="img" aria-label="Red pencil writing fades to a faint ghost under red light, while it stands out bright red on photographic paper">
<defs>
<radialGradient id="pwRed" cx=".5" cy=".35" r=".8"><stop offset="0" stop-color="#a3262a"/><stop offset="1" stop-color="#841d21"/></radialGradient>
</defs>
<rect x="4" y="4" width="552" height="332" rx="4" fill="#231311" stroke="#5a3a1e" stroke-width="1.5"/>
<g transform="rotate(-1.2 139 130)">
<rect x="24" y="16" width="230" height="240" rx="2" fill="#efe0c2"/>
<rect x="32" y="24" width="214" height="196" fill="url(#pwRed)"/>
<text x="139" y="74" font-family="'Special Elite',monospace" font-size="20" fill="#b83437" text-anchor="middle">WRITTEN IN RED</text>
<text x="139" y="134" font-family="'Special Elite',monospace" font-size="52" fill="#b53236" text-anchor="middle">? ? ?</text>
<path d="M 48 168 Q 110 156 232 170" stroke="#b53236" stroke-width="5" fill="none"/>
<text x="139" y="243" font-family="'Special Elite',monospace" font-size="13.5" fill="#3a2718" text-anchor="middle">UNDER THE RED LAMP</text>
</g>
<g transform="rotate(1.4 420 130)">
<rect x="306" y="16" width="230" height="240" rx="2" fill="#efe0c2"/>
<rect x="314" y="24" width="214" height="196" fill="#c8b08a"/>
<text x="421" y="74" font-family="'Special Elite',monospace" font-size="20" fill="#c9231f" text-anchor="middle">STAYS IN THE PLATE</text>
<path d="M 344 130 q 38 -16 76 0 t 76 -2" stroke="#c9231f" stroke-width="7" fill="none" stroke-linecap="round"/>
<path d="M 356 176 h 130 M 372 196 h 100" stroke="#c9231f" stroke-width="5" stroke-linecap="round"/>
<text x="421" y="243" font-family="'Special Elite',monospace" font-size="13.5" fill="#3a2718" text-anchor="middle">ON PHOTOGRAPHIC PAPER</text>
</g>
<g transform="translate(150 290) rotate(-5 130 12)">
<polygon points="0,0 30,12 0,24" fill="#e8c996"/>
<polygon points="24,8 34,12 24,16" fill="#b6211b"/>
<rect x="30" y="0" width="250" height="24" rx="3" fill="#c92e26" stroke="#5a1512"/>
<rect x="40" y="4" width="220" height="16" fill="#f0deb8"/>
<text x="66" y="16" font-family="'Special Elite',monospace" font-size="11" fill="#8c221c">RED WAX CRAYON</text>
</g>
</svg>
<p class="plate-caption">Red pencil on red light is barely a ghost — your eyes slide straight off it. <b>A photographic plate does not depend on the red lamp.</b> If anything was written here for later, a plate will remember it.</p>
`,
  };
}
