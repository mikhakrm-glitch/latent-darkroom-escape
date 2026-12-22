// The red wax pencil from the apron's pocket: teaches why red ink vanishes under the red lamp.
import { pencilSVG } from '../art-assets.js';

export function pencilView() {
  return {
    title: 'Red Wax Pencil',
    sub: 'A stub of red wax pencil from the apron’s pocket. M. used pencils like this.',
    panelClass: 'panel-plate',
    html: pencilSVG() + "<p class=\"plate-caption\">Red pencil on red light is barely a ghost — your eyes slide straight off it. <b>A photographic plate does not depend on the red lamp.</b> If anything was written here for later, a plate will remember it.</p>",
  };
}