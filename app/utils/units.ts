import {Vector3} from '../store/useMeasure';

// Euclidean distance between two points in 3D space
export function distanceBetween(a: Vector3, b: Vector3): number {
  const dx = a.x - b.x;
  const dy = a.y - b.y;
  const dz = a.z - b.z;
  return Math.sqrt(dx * dx + dy * dy + dz * dz);
}

// Convert meters to feet
export function metersToFeet(m: number): number {
  return m * 3.28084;
}

// Convert feet to meters
export function feetToMeters(ft: number): number {
  return ft / 3.28084;
}

// Format a value according to unit
export function formatLength(raw: number, unit: 'm' | 'ft'): string {
  const val = unit === 'm' ? raw : metersToFeet(raw);
  const suffix = unit === 'm' ? 'm' : 'ft';
  return `${val.toFixed(2)} ${suffix}`;
}
