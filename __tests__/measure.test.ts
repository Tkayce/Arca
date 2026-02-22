import {computeArea, computeWidthBreadth} from '../app/utils/polygon';
import {distanceBetween} from '../app/utils/units';

const pts = [
  {x: 0, y: 0, z: 0},
  {x: 1, y: 0, z: 0},
  {x: 1, y: 0, z: 1},
  {x: 0, y: 0, z: 1},
];

test('distance between points', () => {
  expect(distanceBetween(pts[0] as any, pts[1] as any)).toBeCloseTo(1);
  expect(distanceBetween(pts[0] as any, pts[2] as any)).toBeCloseTo(Math.sqrt(2));
});

test('area of square', () => {
  expect(computeArea(pts as any)).toBeCloseTo(1);
});

test('width/breadth of square', () => {
  const {width, breadth} = computeWidthBreadth(pts as any);
  expect(width).toBeCloseTo(1);
  expect(breadth).toBeCloseTo(1);
});
