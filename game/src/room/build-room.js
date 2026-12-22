// Assembles the room SVG from its parts, back to front.
import { roomDefs } from '../art-assets.js';
import { wallScene } from './part-wall.js';
import { doorScene } from './part-door.js';
import { obscuraScene } from './part-obscura.js';
import { benchScene } from './part-bench.js';
import { cabinetScene } from './part-cabinet.js';
import { linenScene } from './part-linen.js';

export function buildRoom(svg) {
  svg.innerHTML = [
    roomDefs(),
    wallScene(),
    obscuraScene(),
    doorScene(),
    benchScene(),
    cabinetScene(),
    linenScene(),
    '<g id="dust" pointer-events="none"></g>',
  ].join('');
}