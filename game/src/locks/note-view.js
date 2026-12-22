// The note pinned to the cabinet door: ties the test strip, the wax pencil and Plate IV together.
import { noteSVG } from '../art-assets.js';

export function noteView() {
  return {
    title: 'The Note on the Cabinet',
    sub: 'Pinned crooked to the cabinet door, in a careful, slightly shaking hand.',
    panelClass: 'panel-plate',
    html: `${noteSVG()}<p class="plate-caption">M. worked here before you. The strip above the trays gives the seconds; the red wax pencil tells you why only the plate can be trusted.</p>`,
  };
}