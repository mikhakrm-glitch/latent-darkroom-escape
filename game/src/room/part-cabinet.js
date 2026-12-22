// The plate cabinet: glass upper door, three-window dial lock, Plate IV, and bottles on top.
import { label, glintFrame, glintDot } from './palette.js';

function bottle(x, h, w, glassFill, capColor, tag) {
  const base = 216;
  const top = base - h;
  const neckW = Math.round(w * 0.38);
  return `
<rect x="${x - w / 2}" y="${top}" width="${w}" height="${h}" rx="4" fill="${glassFill}" stroke="#0d0808" stroke-width="1.2"/>
<rect x="${x - neckW / 2}" y="${top - 11}" width="${neckW}" height="13" fill="${glassFill}" stroke="#0d0808" stroke-width="1"/>
<rect x="${x - neckW / 2 - 1.5}" y="${top - 13.5}" width="${neckW + 3}" height="4.5" rx="1.6" fill="${capColor}"/>
<rect x="${x - w / 2 + 2.6}" y="${top + 5}" width="3" height="${h - 12}" rx="1.5" fill="#fff" opacity=".22"/>
<rect x="${x - w / 2 + 2}" y="${top + h * 0.4}" width="${w - 4}" height="${h * 0.4}" rx="1.5" fill="#ecd9b3" stroke="#5a3e20" stroke-width=".8"/>
${label(x, top + h * 0.4 + h * 0.4 * 0.66, tag, { size: 6.2, fill: '#2c1c13', font: 'type' })}`;
}

function bottles() {
  return `
<g class="hot" data-hot="bottles" data-label="Chemical bottles" tabindex="0" role="button" aria-label="Bottles of developer, stop bath and fixer">
${bottle(986, 50, 24, 'url(#gBottleAmber)', '#3a2412', 'D-76')}
${bottle(1016, 40, 20, 'url(#gVerdigris)', '#1d4a44', 'STOP')}
${bottle(1044, 46, 22, 'url(#gVerdigris)', '#3a2412', 'FIX')}
<!-- a stack of plate boxes -->
<rect x="1066" y="198" width="66" height="18" rx="1.5" fill="#c9b086" stroke="#4a331a" stroke-width="1.2"/>
<rect x="1072" y="182" width="54" height="16" rx="1.5" fill="#d6be94" stroke="#4a331a" stroke-width="1.2"/>
${label(1099, 193.5, 'PLATES · IV', { size: 6.4, fill: '#3a2614', font: 'type', spacing: 0.5 })}
${label(1099, 210.5, 'DO NOT EXPOSE', { size: 5, fill: '#4a331a', font: 'type', spacing: 0.4 })}
${glintFrame(962, 172, 178, 50, 8)}
${glintDot(1150, 178)}
</g>`;
}

function upperInterior() {
  return `
<rect x="967" y="246" width="171" height="156" fill="#120b0c"/>
<rect x="967" y="246" width="171" height="156" fill="url(#gShelfShade)" opacity=".45"/>
<rect x="967" y="246" width="171" height="30" fill="#070304" opacity=".5"/>
<!-- a film strip dangling from the top shelf -->
<g transform="rotate(2.5 1128 250)">
<rect x="1124" y="248" width="9" height="52" rx="1.5" fill="#17110f" stroke="#0a0708" stroke-width=".8"/>
<g fill="#d9c39b" opacity=".7"><rect x="1125" y="254" width="1.6" height="3"/><rect x="1130.2" y="254" width="1.6" height="3"/><rect x="1125" y="264" width="1.6" height="3"/><rect x="1130.2" y="264" width="1.6" height="3"/><rect x="1125" y="274" width="1.6" height="3"/><rect x="1130.2" y="274" width="1.6" height="3"/><rect x="1125" y="284" width="1.6" height="3"/><rect x="1130.2" y="284" width="1.6" height="3"/><rect x="1125" y="293" width="1.6" height="3"/><rect x="1130.2" y="293" width="1.6" height="3"/></g>
<rect x="1126" y="258" width="5" height="8" fill="#2a1c1c"/><rect x="1126" y="278" width="5" height="8" fill="#241a1c"/>
</g>
<!-- shelves -->
<rect x="967" y="300" width="171" height="5" fill="#4a2a1c"/>
<rect x="967" y="352" width="171" height="5" fill="#4a2a1c"/>
<line x1="967" y1="300" x2="1138" y2="300" stroke="#8a5a3a" stroke-width="1" opacity=".45"/>
<line x1="967" y1="352" x2="1138" y2="352" stroke="#8a5a3a" stroke-width="1" opacity=".45"/>
<!-- top shelf: stacked plate boxes -->
<rect x="976" y="266" width="46" height="15" rx="1" fill="#3d2a1e" stroke="#180d0a" stroke-width="1"/>
<rect x="982" y="281" width="52" height="16" rx="1" fill="#46301f" stroke="#180d0a" stroke-width="1"/>
<rect x="986" y="285" width="20" height="8" fill="#e6d2aa" opacity=".85"/>
<rect x="1078" y="274" width="46" height="22" rx="1" fill="#3d2a1e" stroke="#180d0a" stroke-width="1"/>
<rect x="1082" y="286" width="16" height="6" fill="#e6d2aa" opacity=".7"/>
<!-- middle shelf right: plates leaning -->
<rect x="1088" y="322" width="14" height="30" rx="1" fill="url(#gGlassDark)" stroke="#7a8692" stroke-width=".8"/>
<rect x="1106" y="316" width="13" height="36" rx="1" fill="url(#gGlassDark)" stroke="#7a8692" stroke-width=".8"/>
<line x1="1110" y1="320" x2="1110" y2="338" stroke="#9fc0d8" stroke-width="1" opacity=".35"/>
<!-- bottom shelf: boxes -->
<rect x="978" y="370" width="54" height="26" rx="1" fill="#3a281c" stroke="#180d0a" stroke-width="1"/>
<rect x="1050" y="376" width="40" height="20" rx="1" fill="#3f2c1f" stroke="#180d0a" stroke-width="1"/>
<rect x="1055" y="382" width="16" height="7" fill="#e6d2aa" opacity=".65"/>`;
}

function cabinetOpenBits() {
  return `
<g id="cab-open">
<rect x="967" y="246" width="171" height="156" fill="url(#gPoolWarm)" opacity=".85"/>
<!-- open glass door swung to the right -->
<polygon points="1138,246 1154,240 1154,410 1138,402" fill="#2c1512" stroke="#5a3320" stroke-width="1.2"/>
<line x1="1151" y1="243" x2="1151" y2="406" stroke="#8a5a3a" stroke-width="1" opacity=".5"/>
<!-- Plate IV on the middle shelf -->
<g id="plate-iv" class="hot" data-hot="plate" data-label="Plate IV" tabindex="0" role="button" aria-label="Plate IV on the middle shelf">
<g transform="rotate(-2 1043 334)">
<rect x="1014" y="318" width="58" height="32" rx="2" fill="url(#gGlassDark)" stroke="#8b96a2" stroke-width="1.3"/>
<line x1="1020" y1="323.5" x2="1046" y2="323" stroke="#9fc0d8" stroke-width="1.3" opacity=".5"/>
<line x1="1021" y1="326.5" x2="1036" y2="326.2" stroke="#9fc0d8" stroke-width=".9" opacity=".35"/>
<rect x="1052" y="335" width="16" height="11" rx="1" fill="#ecd9b3" stroke="#5a3e20" stroke-width=".7"/>
${label(1060, 344, 'IV', { size: 8.5, fill: '#2c1c13', font: 'type' })}
</g>
${glintFrame(1006, 310, 76, 48, 8)}
${glintDot(1078, 314)}
</g>
</g>`;
}

function cabinetClosedBits() {
  return `
<g id="cab-closed">
<rect x="967" y="246" width="171" height="156" fill="#0b0608" opacity=".5"/>
<polygon points="978,246 1012,246 978,356" fill="#cfe6ff" opacity=".07"/>
<polygon points="1020,246 1034,246 990,402 974,402" fill="#cfe6ff" opacity=".055"/>
<rect x="967" y="246" width="171" height="156" fill="none" stroke="#5a3a1e" stroke-width="5"/>
<rect x="972" y="251" width="161" height="146" fill="none" stroke="#2a1710" stroke-width="2"/>
<rect x="1134" y="260" width="7" height="15" rx="1.5" fill="#221c1e"/>
<rect x="1134" y="374" width="7" height="15" rx="1.5" fill="#221c1e"/>
<rect x="975" y="318" width="12" height="16" rx="2" fill="url(#gBrass)" stroke="#5c3d15" stroke-width="1"/>
</g>`;
}

function dialLock() {
  const windows = [[1024, 'room-dial-d1'], [1048, 'room-dial-d2'], [1072, 'room-dial-d3']];
  return `
<g class="hot" data-hot="cabinet" data-label="Plate cabinet dial" tabindex="0" role="button" aria-label="The plate cabinet’s three-window brass dial">
<rect x="1000" y="416" width="110" height="46" rx="7" fill="#120a08" opacity=".55"/>
<ellipse cx="1054" cy="439" rx="76" ry="50" fill="url(#gLockGlow)"/>
<rect x="1002" y="418" width="106" height="42" rx="6" fill="url(#gBrass)" stroke="#5c3d15" stroke-width="1.7"/>
<rect x="1006" y="422" width="98" height="34" rx="4" fill="none" stroke="#fff0c8" stroke-opacity=".35" stroke-width="1"/>
${windows.map(([x, id]) => `<rect x="${x - 10}" y="424" width="20" height="28" rx="2.5" fill="#150d0a" stroke="#5c3d15" stroke-width="1.3"/><text id="${id}" x="${x}" y="446.5" font-family="'Special Elite', monospace" font-size="20" fill="#f3e2bd" text-anchor="middle">0</text>`).join('')}
    <circle cx="1094" cy="440" r="10" fill="url(#gBrassRound)" stroke="#5c3d15" stroke-width="1.3"/>
    <g stroke="#5c3d15" stroke-width="1.2" opacity=".7">
      <line x1="1094" y1="431" x2="1094" y2="449"/><line x1="1085" y1="440" x2="1103" y2="440"/><line x1="1088" y1="434" x2="1100" y2="446"/><line x1="1100" y1="434" x2="1088" y2="446"/>
    </g>
    <circle class="cab-led" cx="1094" cy="424" r="2.3" fill="#4a1410"/>
    ${glintFrame(996, 411, 118, 56, 10)}
    ${glintDot(1002, 414)}
  </g>`;
}

export function cabinetScene() {
return `
  <defs>
    <linearGradient id="gBottleAmber" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#c2803a"/><stop offset=".55" stop-color="#8a5222"/><stop offset="1" stop-color="#4a2a12"/>
    </linearGradient>
  </defs>
  <g id="cabinet">
    <ellipse cx="1052" cy="602" rx="112" ry="12" fill="#000" opacity=".4"/>
    <rect x="966" y="590" width="22" height="14" fill="#150a08"/>
    <rect x="1118" y="590" width="22" height="14" fill="#150a08"/>
    <rect x="955" y="228" width="195" height="364" fill="url(#gFrameWood)" stroke="#0d0606" stroke-width="2.2"/>
    <rect x="955" y="228" width="195" height="364" fill="url(#pHatchFine)" opacity=".35"/>
    <rect x="946" y="216" width="213" height="16" rx="2" fill="#3a2019" stroke="#0d0606" stroke-width="1.8"/>
    <line x1="950" y1="219.5" x2="1155" y2="219.5" stroke="#7a4a30" stroke-width="1.2" opacity=".55"/>
    <path d="M949 217.4 h207" stroke="#ffb98f" stroke-width="1.3" opacity=".42"/>
    <!-- upper interior, then open/closed overlays -->
    <g clip-path="url(#clipCabUpper)">${upperInterior()}</g>
    ${cabinetOpenBits()}
    ${cabinetClosedBits()}
    <!-- film strip curling over the top frame -->
    <g transform="rotate(4 1062 234)">
      <rect x="1057" y="232" width="9" height="40" rx="1.5" fill="#17110f" stroke="#0a0708" stroke-width=".9"/>
      <g fill="#d9c39b" opacity=".7"><rect x="1058" y="240" width="1.6" height="3"/><rect x="1063.2" y="240" width="1.6" height="3"/><rect x="1058" y="250" width="1.6" height="3"/><rect x="1063.2" y="250" width="1.6" height="3"/><rect x="1058" y="260" width="1.6" height="3"/><rect x="1063.2" y="260" width="1.6" height="3"/></g>
      <rect x="1059" y="245" width="5" height="7" fill="#2a1c1c"/>
    </g>
    <!-- framing around upper glass -->
    <rect x="961" y="240" width="183" height="168" fill="none" stroke="#2a1511" stroke-width="3"/>
    ${dialLock()}
    <!-- lower doors -->
    <rect x="967" y="470" width="81" height="110" rx="2" fill="#2c1512" stroke="#120807" stroke-width="1.6"/>
    <rect x="1054" y="470" width="84" height="110" rx="2" fill="#2c1512" stroke="#120807" stroke-width="1.6"/>
    <path d="M970 471.5 h74 M1057 471.5 h78" stroke="#ffb98f" stroke-width="1" opacity=".28"/>
    <rect x="974" y="477" width="67" height="96" rx="1.5" fill="none" stroke="#4a271d" stroke-width="1.2" opacity=".75"/>
    <rect x="1061" y="477" width="70" height="96" rx="1.5" fill="none" stroke="#4a271d" stroke-width="1.2" opacity=".75"/>
    <circle cx="1040" cy="524" r="4.4" fill="url(#gBrassRound)" stroke="#3a2410" stroke-width="1"/>
    <circle cx="1062" cy="524" r="4.4" fill="url(#gBrassRound)" stroke="#3a2410" stroke-width="1"/>
    <g id="cab-note" class="hot" data-hot="note" data-label="M.'s note" tabindex="0" role="button" aria-label="A pinned note on the cabinet door">
      <rect x="981" y="487" width="52" height="62" rx="1.5" fill="#f2e3c2" stroke="#6b4a26" stroke-width="1.2" transform="rotate(-2 1007 518)"/>
      <path d="M 1021 487 L 1033 497 L 1021 497 Z" fill="#d4be96"/>
      <circle cx="1007" cy="490" r="2.4" fill="url(#gBrassRound)"/>
      <text x="1005" y="507" font-family="'Special Elite',monospace" font-size="8.5" fill="#3a2718" text-anchor="middle">PLATE IV</text>
      <ellipse cx="1005" cy="521" rx="15" ry="8" fill="none" stroke="#c9231f" stroke-width="1.6"/>
      <text x="1005" y="524.5" font-family="'Special Elite',monospace" font-size="9.5" fill="#c9231f" text-anchor="middle">13 s</text>
      <text x="1005" y="540" font-family="'Special Elite',monospace" font-size="7" fill="#3a2718" text-anchor="middle">only this one</text>
      <g class="glint"><rect class="glint-frame" x="974" y="481" width="66" height="74" rx="8"/></g>
    </g>
    ${bottles()}
  </g>`;
}