// The workbench: three trays, the pinned test strip, the enlarger and its EXPOSE timer dial.
import { label, glintFrame, glintDot } from './palette.js';

function timerTicks(cx, cy) {
  let out = '';
  for (let v = 0; v <= 20; v += 1) {
    const a = ((-135 + v * 13.5) * Math.PI) / 180;
    const major = v % 5 === 0;
    const r1 = major ? 11.5 : 14.2;
    const r2 = 17.2;
    out += `<line x1="${(cx + Math.sin(a) * r1).toFixed(2)}" y1="${(cy - Math.cos(a) * r1).toFixed(2)}" x2="${(cx + Math.sin(a) * r2).toFixed(2)}" y2="${(cy - Math.cos(a) * r2).toFixed(2)}" stroke="#3a2412" stroke-width="${major ? 1.5 : 0.8}"/>`;
  }
  return out;
}

function testStrip() {
  const strips = [
    { x: 510, lbl: '9s', ghost: 0.28, shape: 0.16 },
    { x: 546, lbl: '11s', ghost: 0.44, shape: 0.3 },
    { x: 582, lbl: '13s', ghost: 0.66, shape: 0.5 },
    { x: 618, lbl: '15s', ghost: 0.86, shape: 0.62 },
  ];
  let out = '';
  for (const s of strips) {
    out += `<rect x="${s.x - 14}" y="388" width="28" height="40" fill="url(#gPaper)" stroke="#3a2718" stroke-opacity=".45" stroke-width=".8"/>`;
    out += `<rect x="${s.x - 10.5}" y="391.5" width="21" height="33" fill="#a8906a" opacity="${s.ghost}"/>`;
    out += `<ellipse cx="${s.x}" cy="407" rx="6.5" ry="8" fill="#463122" opacity="${s.shape}"/>`;
    out += label(s.x, 437, s.lbl, { size: 8.6, fill: '#e8d3ab', font: 'type' });
  }
  const ring = `<g transform="rotate(-8 582 407.5)"><ellipse cx="582" cy="407.5" rx="20" ry="26" fill="none" stroke="#ff3c2c" stroke-width="2.6"/><ellipse cx="582" cy="407.5" rx="17.5" ry="23" fill="none" stroke="#ff8a66" stroke-width=".9" opacity=".7"/></g>`;
  return `
<g class="hot" data-hot="teststrip" data-label="Test strip" tabindex="0" role="button" aria-label="A strip of exposure tests pinned to the wall">
<rect x="486" y="380" width="150" height="62" rx="3" fill="#170d0c" stroke="#4a2f1c" stroke-width="1.6"/>
<rect x="486" y="380" width="150" height="62" rx="3" fill="url(#pHatchFine)" opacity=".3"/>
<circle cx="561" cy="383" r="2.6" fill="url(#gBrassRound)"/>
${out}
${ring}
${glintFrame(480, 374, 162, 74, 8)}
${glintDot(642, 380)}
</g>`;
}

function tray(x, liquid, name, extra = '') {
  return `
<g>
<rect x="${x - 45}" y="440" width="90" height="34" rx="6" fill="#120a08" opacity=".55"/>
<rect x="${x - 43}" y="442" width="86" height="28" rx="5" fill="url(#gTrayRim)" stroke="#232529" stroke-width="1.4"/>
<path d="M${x - 39} 443.5 h78" stroke="#efe9dd" stroke-width="1" opacity=".45"/>
<rect x="${x - 38}" y="446.5" width="76" height="19.5" rx="3" fill="url(#${liquid})"/>
<rect x="${x - 34}" y="448.5" width="30" height="3.6" rx="1.8" fill="#fff" opacity=".28"/>
<circle cx="${x + 27}" cy="456" r="3" fill="#fff" opacity=".14"/>
${extra}
<rect x="${x - 26}" y="477" width="52" height="13" rx="1.6" fill="#ecd9b3" stroke="#5a3e20" stroke-width="1"/>
${label(x, 486.6, name, { size: 8, fill: '#2c1c13', font: 'type', spacing: 0.6 })}
</g>`;
}

function trays() {
  return `
<g class="hot" data-hot="tray" data-label="Developing trays" tabindex="0" role="button" aria-label="Three developing trays">
${tray(533, 'gLiquidDev', 'DEVELOP', `
<g id="tray-plate" transform="rotate(-3 534 456)">
<rect x="512" y="448.5" width="44" height="15.5" rx="2" fill="url(#gGlassDark)" stroke="#6c7a86" stroke-width=".9" opacity=".95"/>
<line x1="518" y1="451.5" x2="540" y2="451.5" stroke="#9fc0d8" stroke-width="1" opacity=".4"/>
</g>
<g id="tray-print-ghost" transform="rotate(2 534 456)">
<rect x="515" y="448" width="38" height="15" rx="1.5" fill="#f1e2c2" stroke="#6b4a26" stroke-width=".8"/>
<line x1="520" y1="453.5" x2="545" y2="452.5" stroke="#c9231f" stroke-width="1.6" opacity=".85"/>
<line x1="520" y1="457.5" x2="540" y2="457" stroke="#c9231f" stroke-width="1.2" opacity=".7"/>
</g>`)}
${tray(623, 'gLiquidStop', 'STOP', `
<g transform="rotate(22 650 452)">
<rect x="647" y="440" width="5" height="26" rx="2.5" fill="#cfe6df" opacity=".55" stroke="#7fa69a" stroke-width=".6"/>
<circle cx="649.5" cy="464" r="2.6" fill="#d93a2c"/>
</g>`)}
${tray(713, 'gLiquidFix', 'FIX')}
<!-- tongs resting across the stop bath -->
<line x1="600" y1="437" x2="650" y2="432" stroke="#b9bfc6" stroke-width="2.6" stroke-linecap="round"/>
<line x1="600" y1="440.4" x2="650" y2="435.4" stroke="#8f969e" stroke-width="2.2" stroke-linecap="round"/>
<path d="M 600 437 q -7 1.7 0 3.4" stroke="#b9bfc6" stroke-width="2" fill="none"/>
${glintFrame(482, 434, 280, 62, 10)}
${glintDot(766, 440)}
</g>`;
}

function benchBody() {
  return `
<ellipse cx="690" cy="640" rx="242" ry="16" fill="#000" opacity=".35"/>
<rect x="478" y="560" width="18" height="80" fill="#1a0c0a"/>
<rect x="884" y="560" width="18" height="80" fill="#1a0c0a"/>
<rect x="470" y="488" width="438" height="72" fill="url(#gBenchFront)"/>
<rect x="470" y="488" width="438" height="72" fill="url(#pHatchFine)" opacity=".35"/>
<rect x="484" y="497" width="190" height="54" rx="3" fill="#2d1613" stroke="#120807" stroke-width="1.4"/>
<rect x="690" y="497" width="204" height="54" rx="3" fill="#2d1613" stroke="#120807" stroke-width="1.4"/>
<rect x="490" y="502" width="178" height="44" rx="2" fill="none" stroke="#4a271d" stroke-width="1" opacity=".7"/>
<rect x="696" y="502" width="192" height="44" rx="2" fill="none" stroke="#4a271d" stroke-width="1" opacity=".7"/>
<rect x="563" y="521" width="32" height="7" rx="3.5" fill="url(#gBrass)" stroke="#5c3d15" stroke-width="1"/>
<rect x="776" y="521" width="32" height="7" rx="3.5" fill="url(#gBrass)" stroke="#5c3d15" stroke-width="1"/>
<polygon points="486,446 892,446 916,476 462,476" fill="url(#gBench)" stroke="#160a08" stroke-width="1.6"/>
<polygon points="486,446 892,446 916,476 462,476" fill="url(#pHatchLight)" opacity=".5"/>
<path d="M 492 450 L 888 450 M 478 462 L 900 462" stroke="#6b3c27" stroke-width="1" opacity=".4"/>
<rect x="462" y="476" width="454" height="13" rx="2" fill="#24110e" stroke="#0f0706" stroke-width="1.2"/>
<line x1="466" y1="478.5" x2="912" y2="478.5" stroke="#6b3c27" stroke-width="1" opacity=".45"/>
<path d="M520 456 q 80 -6 160 0 M610 466 q 90 -5 180 0 M498 470 q 60 -4 120 0 M700 452 q 70 -5 150 0" stroke="#24110c" stroke-width="1.3" fill="none" opacity=".55"/>
<path d="M466 477 h446" stroke="#ffb98f" stroke-width="1" opacity=".28"/>
<ellipse cx="533" cy="473" rx="50" ry="6" fill="#0a0504" opacity=".45"/>
<ellipse cx="623" cy="473" rx="50" ry="6" fill="#0a0504" opacity=".45"/>
<ellipse cx="713" cy="473" rx="50" ry="6" fill="#0a0504" opacity=".45"/>
<ellipse cx="852" cy="460" rx="50" ry="7" fill="#0a0504" opacity=".45"/>`;
}

function enlarger() {
  const cx = 851;
  const cy = 407;
  return `
<!-- base -->
<rect x="812" y="440" width="80" height="18" rx="3" fill="url(#gIron)" stroke="#0c0a0b" stroke-width="1.4"/>
<rect x="812" y="440" width="80" height="18" rx="3" fill="url(#pHatchFine)" opacity=".4"/>
<circle cx="826" cy="449" r="4.2" fill="url(#gBrassRound)" stroke="#5c3d15" stroke-width="1"/>
<circle cx="878" cy="449" r="4.2" fill="url(#gBrassRound)" stroke="#5c3d15" stroke-width="1"/>
<!-- column -->
<rect x="845" y="286" width="16" height="160" fill="url(#gIron)" stroke="#0c0a0b" stroke-width="1.4"/>
<line x1="849" y1="290" x2="849" y2="444" stroke="#6a5f63" stroke-width="1" opacity=".55"/>
<g stroke="#d6a14b" stroke-width="1" opacity=".6">
<line x1="857" y1="300" x2="861" y2="300"/><line x1="857" y1="318" x2="861" y2="318"/><line x1="857" y1="336" x2="861" y2="336"/><line x1="857" y1="354" x2="861" y2="354"/><line x1="857" y1="372" x2="861" y2="372"/>
</g>
<rect x="838" y="278" width="30" height="12" rx="3" fill="#2e2729" stroke="#0c0a0b" stroke-width="1.2"/>
<!-- head housing -->
<rect x="788" y="290" width="86" height="36" rx="4" fill="#3f1c19" stroke="#120808" stroke-width="1.8"/>
<rect x="788" y="290" width="86" height="36" rx="4" fill="url(#pHatchFine)" opacity=".4"/>
<path d="M791 291.6 h80" stroke="#ffb98f" stroke-width="1.4" opacity=".5"/>
<rect x="788" y="311" width="86" height="6" fill="url(#gBrass)" opacity=".9"/>
<line x1="796" y1="298" x2="822" y2="298" stroke="#1c0c0a" stroke-width="1.6"/><line x1="796" y1="302" x2="818" y2="302" stroke="#1c0c0a" stroke-width="1.6"/><line x1="796" y1="306" x2="822" y2="306" stroke="#1c0c0a" stroke-width="1.6"/>
<!-- bellows -->
<polygon points="800,326 836,326 828,352 808,352" fill="#191113" stroke="#0a0708" stroke-width="1.2"/>
<path d="M 803 331 h 30 M 806 337 h 26 M 808 343 h 22 M 809 348 h 20" stroke="#3a2c2e" stroke-width="1" opacity=".8"/>
<!-- lens -->
<rect x="806" y="352" width="24" height="17" rx="2" fill="url(#gBrass)" stroke="#5c3d15" stroke-width="1.3"/>
<line x1="812" y1="352" x2="812" y2="369" stroke="#6b4a1e" stroke-width="1" opacity=".6"/>
<polygon points="806,371 830,371 862,446 778,446" fill="#ffb27a" opacity=".08"/>
<ellipse cx="818" cy="370.5" rx="12" ry="4" fill="#ffd9a8" opacity=".55"/>
<ellipse cx="818" cy="370.5" rx="12" ry="4" fill="url(#gGlassDark)" stroke="#ffe1a3" stroke-width=".8"/>
<circle cx="814" cy="369.5" r="1.6" fill="#cfe6ff" opacity=".7"/>
<!-- swinging red filter -->
<g id="filter-disc">
<line x1="846" y1="352" x2="866" y2="356" stroke="#1c1819" stroke-width="2.4" stroke-linecap="round"/>
<circle cx="866" cy="366" r="10.5" fill="#ff3a2e" fill-opacity=".78" stroke="#ffb199" stroke-width=".9"/>
<circle cx="862" cy="361.5" r="3" fill="#ffd9c2" opacity=".5"/>
</g>
<!-- timer control box -->
<g class="hot" data-hot="timer" data-label="Exposure timer dial" tabindex="0" role="button" aria-label="The enlarger’s expose timer dial">
<ellipse cx="851" cy="410" rx="54" ry="50" fill="url(#gLockGlow)"/>
<rect x="816" y="380" width="70" height="60" rx="7" fill="#2b1512" stroke="#6e4a1c" stroke-width="1.8"/>
<rect x="816" y="380" width="70" height="60" rx="7" fill="url(#pHatchFine)" opacity=".3"/>
<circle cx="821" cy="385" r="1.8" fill="#d6a14b"/><circle cx="881" cy="385" r="1.8" fill="#d6a14b"/>
<circle cx="821" cy="435" r="1.8" fill="#d6a14b"/><circle cx="881" cy="435" r="1.8" fill="#d6a14b"/>
<circle cx="${cx}" cy="${cy}" r="23" fill="url(#gBrassRound)" stroke="#5c3d15" stroke-width="1.3"/>
<circle cx="${cx}" cy="${cy}" r="17.4" fill="#f0dfbc" stroke="#6b4a1e" stroke-width=".9"/>
${timerTicks(cx, cy)}
<g id="room-timer-pointer" transform="rotate(-135 ${cx} ${cy})">
<line x1="${cx}" y1="${cy}" x2="${cx}" y2="${cy - 15}" stroke="#c22a1f" stroke-width="2.2" stroke-linecap="round"/>
</g>
<circle cx="${cx}" cy="${cy}" r="3" fill="url(#gBrassRound)" stroke="#5c3d15" stroke-width=".8"/>
${label(cx, 436.5, 'EXPOSE · SEC', { size: 5.2, fill: '#e8cfa0', font: 'type', spacing: 0.7 })}
${glintFrame(810, 374, 82, 72, 10)}
${glintDot(894, 378)}
</g>`;
}

export function benchScene() {
  return `<g id="bench">${testStrip()}${benchBody()}${trays()}${enlarger()}</g>`;
}