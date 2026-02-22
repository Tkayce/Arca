import React, {useEffect, useRef, useState} from 'react';
import {View} from 'react-native';
import {s} from 'react-native-wind';
import {
  ViroARScene,
  ViroText,
  ViroARSceneNavigator,
  ViroConstants,
} from '@reactvision/react-viro';
import {HUD} from './HUD';
import {useMeasure, Vector3} from '../store/useMeasure';
import * as Haptics from 'expo-haptics';
import {captureRef} from 'react-native-view-shot';
import * as MediaLibrary from 'expo-media-library';

// underlying scene rendered by the navigator
function SceneContent() {
  const addPoint = useMeasure((s: any) => s.addPoint);
  const setReticle = useMeasure((s: any) => s.setReticle);

  useEffect(() => {
    useMeasure.getState().loadUnit();
    // initialize reticle location once
    const base: Vector3 = {x: 0, y: -0.01, z: -0.5};
    setReticle(base);
    // optionally update periodically (placeholder logic)
    const iv = setInterval(() => setReticle(base), 500);
    return () => clearInterval(iv);
  }, []);

  function onTrackingUpdated(state: number) {
    // we could respond to plane detection here
  }

  function onTouchSource(event: any) {
    const currentRet = useMeasure.getState().reticle;
    if (!currentRet) return;
    const snapThreshold = 0.05;
    let snapped = false;
    const anchors = useMeasure.getState().points;
    for (const p of anchors) {
      const dx = p.x - currentRet.x;
      const dy = p.y - currentRet.y;
      const dz = p.z - currentRet.z;
      const dist = Math.hypot(dx, dy, dz);
      if (dist < snapThreshold) {
        addPoint(p);
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        snapped = true;
        break;
      }
    }
    if (!snapped) {
      addPoint(currentRet);
    }
  }

  // render labels for existing points
  const labels = (() => {
    const pts = useMeasure.getState().points;
    const unit = useMeasure.getState().unit;
    const {formatLength} = require('../utils/units');
    return pts.map((p: Vector3, i: number) => {
      if (i === 0) return null;
      const a = pts[i - 1];
      const b = p;
      const mid: Vector3 = {
        x: (a.x + b.x) / 2,
        y: (a.y + b.y) / 2 + 0.05,
        z: (a.z + b.z) / 2,
      };
      const len = Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z);
      return (
        <ViroText
          key={`lbl-${i}`}
          text={formatLength(len, unit)}
          position={[mid.x, mid.y, mid.z]}
          style={s`text-white text-2xl`} 
          transformBehaviors={["billboard"]}
        />
      );
    });
  })();

  // placeholder reticle at center
  const reticlePosConst: Vector3 = {x: 0, y: -0.01, z: -0.5};
  useEffect(() => {
    setReticle(reticlePosConst);
  }, []);
  const reticle = <ViroText text="+" position={[reticlePosConst.x, reticlePosConst.y, reticlePosConst.z]} style={s`text-white text-xl`} />;

  return (
    <ViroARScene onTrackingUpdated={onTrackingUpdated} onTouch={onTouchSource}>
      {reticle}
      {labels}
    </ViroARScene>
  );
}

// container exported for use in navigator
export default function ARView() {
  const nativeRef = useRef(null);
  // no need for external anchor store; we will read from measure state

  async function takeSnapshot() {
    try {
      if (!nativeRef.current) {
        console.warn('snapshot failed: nativeRef.current is null');
        return;
      }
      const uri = await captureRef(nativeRef.current, {
        format: 'png',
        quality: 0.9,
      });
      const asset = await MediaLibrary.createAssetAsync(uri);
      await MediaLibrary.createAlbumAsync('Arca', asset, false);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    } catch (e) {
      console.warn('snapshot failed', e);
    }
  }

  function handleDrop() {
    const currentRet = useMeasure.getState().reticle;
    if (!currentRet) return;
    const snapThreshold = 0.05;
    let snapped = false;
    const anchors = useMeasure.getState().points;
    for (const p of anchors) {
      const dx = p.x - currentRet.x;
      const dy = p.y - currentRet.y;
      const dz = p.z - currentRet.z;
      const dist = Math.hypot(dx, dy, dz);
      if (dist < snapThreshold) {
        useMeasure.getState().addPoint(p);
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        snapped = true;
        break;
      }
    }
    if (!snapped) {
      useMeasure.getState().addPoint(currentRet);
    }
  }

  return (
    <View style={s`flex-1`}>      
      <ViroARSceneNavigator
        ref={nativeRef}
        initialScene={{scene: SceneContent}}
        style={s`flex-1`}
      />
      <HUD onDrop={handleDrop} onSave={takeSnapshot} />
    </View>
  );
}
