// Assembles the room SVG from its parts, back to front:
// shell → obscura & its sheet → doorway → workbench → cabinet → drying line & light.
import { roomDefs } from './palette.js';
import { wallScene } from './part-wall.js';
import { doorScene } from './part-door.js';
import { obscuraScene } from './part-obscura.js';
import { benchScene } from './part-bench.js';
import { cabinetScene } from './part-cabinet.js';
import { linenScene } from './part-linen.js';
export function buildRoom(svg) {
  svg.innerHTML = [
    roomDefs(),
    '<g clip-path="url(#clipRoom)">',
    wallScene(),
    obscuraScene(),
    doorScene(),
    benchScene(),
    cabinetScene(),
    linenScene(),
    '<g id="dust" pointer-events="none"></g>',
    '</g>',
  ].join('');
}