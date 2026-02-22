import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
// @ts-ignore: sometimes the TS server can't resolve our util file
import {computeArea, computeWidthBreadth} from '../utils/polygon';
import {distanceBetween} from '../utils/units';

// make TS happy about zustand's inferred types


export type Vector3 = {x: number; y: number; z: number};

type Unit = 'm' | 'ft';

interface HistoryEntry {
  points: Vector3[];
  timestamp: number;
}

interface MeasureState {
  points: Vector3[];
  history: HistoryEntry[];
  unit: Unit;
  reticle?: Vector3 | null;
  addPoint: (p: Vector3) => void;
  reset: () => void;
  clearHistory: () => void;
  toggleUnit: () => void;
  loadUnit: () => Promise<void>;
  setReticle: (p: Vector3 | null) => void;
  currentSegment: () => number;
  totalArea: () => number;
  widthBreadth: () => {width: number; breadth: number};
}

const STORAGE_KEY = 'arca_unit';

export const useMeasure = create<MeasureState>((set: any, get: any) => ({
  points: [],
  history: [],
  unit: 'm',
  reticle: null,
  addPoint: (p: Vector3) =>
    set((state: MeasureState) => ({points: [...state.points, p]})),
  reset: () =>
    set((state: MeasureState) => {
      const entry: HistoryEntry = {points: state.points, timestamp: Date.now()};
      return {points: [], history: [entry, ...state.history]};
    }),
  clearHistory: () => set({history: []}),
  toggleUnit: () => {
    const current = get().unit;
    const next: Unit = current === 'm' ? 'ft' : 'm';
    set({unit: next});
    AsyncStorage.setItem(STORAGE_KEY, next).catch(() => {});
  },
  loadUnit: async () => {
    try {
      const stored = await AsyncStorage.getItem(STORAGE_KEY);
      if (stored === 'm' || stored === 'ft') {
        set({unit: stored});
      }
    } catch {}
  },
  setReticle: (p: Vector3 | null) => set({reticle: p}),
  currentSegment: () => {
    const pts = get().points;
    if (pts.length < 2) return 0;
    const a = pts[pts.length - 2];
    const b = pts[pts.length - 1];
    return distanceBetween(a, b);
  },
  totalArea: () => {
    return computeArea(get().points);
  },
  widthBreadth: () => {
    return computeWidthBreadth(get().points);
  },
}));
