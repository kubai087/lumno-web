/*
 * A safe drawn in the grain of the paintings: a cell has ink where the safe's
 * shade there is above the cell's threshold in a 4×4 Bayer pattern. The server
 * draws it at rest (components/home/PrivacySafe.astro); in the browser its
 * wheel turns and it catches the light.
 */

/** The 4×4 Bayer index matrix, row by row. */
const BAYER_4X4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];

export const COLUMNS = 210;
export const ROWS = 168;

interface Box {
  left: number;
  right: number;
  top: number;
  bottom: number;
  radius: number;
}

const BODY: Box = { left: 0, right: COLUMNS, top: 0, bottom: 159, radius: 20 };
const DOOR: Box = { left: 20, right: 190, top: 17, bottom: 142, radius: 11 };
/** The groove pressed into the door, this far inside its edge. */
const GROOVE = 10;
const BOLT_RADIUS = 3;
const BOLTS = [[41, 38], [169, 38], [41, 121], [169, 121]];
const HINGES = [38, 97].map((top) => ({ left: 8, right: 18, top, bottom: top + 24 }));
const FEET = [27, 156].map((left) => ({ left, right: left + 27 }));
const WHEEL = { x: COLUMNS / 2, y: 79.5, hub: 11, inner: 30, outer: 38, spokes: 5, spoke: 2.7, reach: 49, knob: 5.6 };
/** Between two spokes: turned this far, the wheel looks the same again. */
export const WHEEL_STEP = (Math.PI * 2) / WHEEL.spokes;
/** Clear cells around the wheel, so it stands off the door. */
const WHEEL_CLEAR = 1.6;
const WHEEL_EXTENT = WHEEL.reach + WHEEL.knob + WHEEL_CLEAR;
/** The wheel's shadow on the door falls this far down and to the right. */
const SHADOW = { x: 3.5, y: 5 };
/** Where the room's light comes from: above, a little to the left. */
const LAMP = { x: -0.5, y: -0.866 };
/** Half the width of the band of light, in cells. */
const LIGHT_WIDTH = 26;

export interface SafeState {
  /** How far the wheel is turned, in radians. */
  turn: number;
  /** Where the light falls, in cells, and how strong it is, from 0 to 1. */
  light: { x: number; y: number; strength: number };
}

export const AT_REST: SafeState = { turn: 0, light: { x: 0, y: 0, strength: 0 } };

/** The distance to a rounded box's edge: negative inside. */
function toEdge({ left, right, top, bottom, radius }: Box, x: number, y: number) {
  const outX = Math.max(left + radius - x, x - (right - radius));
  const outY = Math.max(top + radius - y, y - (bottom - radius));
  return Math.hypot(Math.max(outX, 0), Math.max(outY, 0)) + Math.min(Math.max(outX, outY), 0) - radius;
}

/** The shade of round metal whose surface leans towards (x, y); its rim is drawn in full. */
const metal = (x: number, y: number, toRim: number) =>
  toRim > -1 ? 1 : 0.48 - 0.5 * (x * LAMP.x + y * LAMP.y);

/** Where a point lies on the wheel: the distance to its nearest edge, and its shade there. */
function wheelAt(offX: number, offY: number, turn: number) {
  const reach = Math.hypot(offX, offY);
  if (reach > WHEEL_EXTENT) return { gap: Infinity, dark: 0 };
  // Every spoke is the same, so the nearest one is laid along the axis.
  const angle = Math.atan2(offY, offX) + Math.PI / 2 - turn;
  const nearest = Math.round(angle / WHEEL_STEP) * WHEEL_STEP;
  const along = reach * Math.cos(angle - nearest);
  const aside = reach * Math.sin(angle - nearest);
  const spoke = nearest + turn - Math.PI / 2;

  const toKnob = Math.hypot(along - WHEEL.reach, aside) - WHEEL.knob;
  const toSpoke = Math.max(Math.abs(aside) - WHEEL.spoke, along - WHEEL.reach);
  const toRing = Math.max(WHEEL.inner - reach, reach - WHEEL.outer);
  const toHub = reach - WHEEL.hub;
  const gap = Math.min(toKnob, toSpoke, toRing, toHub);
  if (gap >= 0) return { gap, dark: 0 };

  if (toHub < 0) {
    // A cap with a groove around its bolt.
    const inBolt = reach < 4.5;
    const lean = inBolt ? reach / 4.5 : reach / WHEEL.hub;
    const rim = inBolt ? -2 : Math.max(toHub, -Math.abs(reach - 5) - 0.4);
    return { gap, dark: metal((offX / reach) * lean, (offY / reach) * lean, rim) };
  }
  if (toKnob < 0) {
    const x = offX - Math.cos(spoke) * WHEEL.reach;
    const y = offY - Math.sin(spoke) * WHEEL.reach;
    return { gap, dark: metal(x / WHEEL.knob, y / WHEEL.knob, toKnob) };
  }
  if (toRing < 0) {
    const half = (WHEEL.outer - WHEEL.inner) / 2;
    const lean = (reach - WHEEL.inner - half) / half;
    return { gap, dark: metal((offX / reach) * lean, (offY / reach) * lean, toRing) };
  }
  const lean = aside / WHEEL.spoke;
  return { gap, dark: metal(-Math.sin(spoke) * lean, Math.cos(spoke) * lean, toSpoke) };
}

/** How dark a point of the safe is without its wheel, from 0 to 1; 0 outside it. */
function bodyShade(x: number, y: number) {
  if (y > BODY.bottom) {
    return FEET.some(({ left, right }) => x > left && x < right) ? 0.72 + (y > ROWS - 1.5 ? 0.28 : 0) : 0;
  }
  const edge = toEdge(BODY, x, y);
  if (edge > 0) return 0;
  const down = y / BODY.bottom;

  const door = toEdge(DOOR, x, y);
  if (door > 0) {
    const hinge = HINGES.find(({ top, bottom }) => y > top - 1.5 && y < bottom + 1.5);
    if (hinge && x > hinge.left - 1.5 && x < hinge.right) {
      const rim = Math.max(hinge.left - x, x - hinge.right, hinge.top - y, y - hinge.bottom);
      if (rim > 0) return 0;
      // A pin in two halves.
      if (Math.abs(y - (hinge.top + hinge.bottom) / 2) < 0.6) return 1;
      return metal(((x - hinge.left) / (hinge.right - hinge.left)) * 2 - 1, 0, rim);
    }
    // The dark gap around the door, then the frame with the light along its rounded edge.
    if (door < 2) return 1;
    if (edge > -1) return 0.3 + 0.7 * down;
    if (edge > -3.5) return 0.1 + 0.42 * down;
    return 0.3 + 0.48 * down ** 0.9;
  }

  if (door > -1.5) return 0;
  const flat = 0.12 + 0.3 * down ** 1.1;
  for (const [boltX, boltY] of BOLTS) {
    const offX = x - boltX;
    const offY = y - boltY;
    const reach = Math.hypot(offX, offY);
    if (reach < BOLT_RADIUS) return metal(offX / BOLT_RADIUS, offY / BOLT_RADIUS, reach - BOLT_RADIUS);
    if (reach < BOLT_RADIUS + 1.2) return 0;
  }
  // The groove: a dark line with the light on its lower lip.
  if (Math.abs(door + GROOVE) < 0.6) return 0.85;
  if (Math.abs(door + GROOVE + 1.2) < 0.6) return 0.04;
  return door > -GROOVE ? flat + 0.1 : flat;
}

const eachCell = (visit: (index: number, x: number, y: number) => void) => {
  for (let index = 0; index < COLUMNS * ROWS; index += 1) {
    visit(index, (index % COLUMNS) + 0.5, Math.floor(index / COLUMNS) + 0.5);
  }
};

/** A drawing of the safe: `plot` marks the cells with ink, row by row, for a state of it. */
export function createSafe() {
  const still = new Float32Array(COLUMNS * ROWS);
  eachCell((index, x, y) => {
    still[index] = bodyShade(x, y);
  });
  const shades = new Float32Array(still.length);
  const ink = new Uint8Array(still.length);
  const lit = new Float32Array(COLUMNS * 2 + ROWS);
  let drawnTurn = Number.NaN;

  const placeWheel = (turn: number) => {
    drawnTurn = turn;
    shades.set(still);
    const reach = Math.ceil(WHEEL_EXTENT + SHADOW.y);
    for (let row = Math.floor(WHEEL.y) - reach; row <= WHEEL.y + reach; row += 1) {
      for (let column = Math.floor(WHEEL.x) - reach; column <= WHEEL.x + reach; column += 1) {
        const offX = column + 0.5 - WHEEL.x;
        const offY = row + 0.5 - WHEEL.y;
        const index = row * COLUMNS + column;
        const { gap, dark } = wheelAt(offX, offY, turn);
        if (gap < 0) shades[index] = dark;
        else if (gap < WHEEL_CLEAR) shades[index] = 0;
        else if (wheelAt(offX - SHADOW.x, offY - SHADOW.y, turn).gap < 0) shades[index] += 0.26;
      }
    }
  };

  return {
    plot({ turn, light }: SafeState) {
      if (turn !== drawnTurn) placeWheel(turn);
      // A slanted band, as a window throws it; one value for every half cell across it.
      // It never takes the whole of a cell's shade, so the outline holds.
      for (let half = 0; half < lit.length; half += 1) {
        const away = (half / 2 - light.x - light.y / 2) / LIGHT_WIDTH;
        lit[half] = 1 - 0.62 * light.strength * Math.exp(-away * away);
      }
      for (let row = 0, index = 0; row < ROWS; row += 1) {
        for (let column = 0; column < COLUMNS; column += 1, index += 1) {
          const threshold = (BAYER_4X4[(row & 3) * 4 + (column & 3)] + 0.5) / 16;
          ink[index] = shades[index] * lit[column * 2 + row] > threshold ? 1 : 0;
        }
      }
      return ink;
    },
  };
}
