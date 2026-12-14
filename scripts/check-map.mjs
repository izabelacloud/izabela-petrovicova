import assert from 'node:assert/strict';
import { gesture, origin, transform } from '../src/pages/mapCamera.js';
const rect = { left: 10, top: 20, width: 500, height: 267 };
const pinch = gesture(
  origin,
  rect,
  [
    [110, 120],
    [210, 120],
  ],
  [
    [60, 120],
    [260, 120],
  ],
);
assert.deepEqual(pinch, { zoom: 2, center: [400, 233.5] });
assert.deepEqual(
  gesture(
    pinch,
    rect,
    [
      [60, 120],
      [260, 120],
    ],
    [
      [110, 120],
      [210, 120],
    ],
  ),
  origin,
);
assert.deepEqual(
  gesture(
    pinch,
    rect,
    [
      [60, 120],
      [260, 120],
    ],
    [
      [70, 120],
      [270, 120],
    ],
  ).center,
  [390, 233.5],
);
assert.deepEqual(
  gesture(pinch, rect, [[60, 120]], [[70, 120]]).center,
  [390, 233.5],
);
assert.equal(transform(pinch, rect, [260, 120], [260, 120], 20).zoom, 16);
