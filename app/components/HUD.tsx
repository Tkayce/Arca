import React, {useEffect} from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import {s} from 'react-native-wind';
import {useMeasure} from '../store/useMeasure';
import {formatLength} from '../utils/units';
import * as Haptics from 'expo-haptics';
import {PRIMARY_COLOR, PRIMARY_LIGHT, PRIMARY_DARK} from '../theme';

interface HUDProps {
  onDrop: () => void;
  onSave: () => void;
}

export const HUD: React.FC<HUDProps> = ({onDrop, onSave}) => {
  const unit = useMeasure((s) => s.unit);
  const toggleUnit = useMeasure((s) => s.toggleUnit);
  const currentSegment = useMeasure((s) => s.currentSegment());
  const area = useMeasure((s) => s.totalArea());
  const {width, breadth} = useMeasure((s) => s.widthBreadth());

  // a small effect to trigger haptic when unit toggled (optional)
  useEffect(() => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
  }, [unit]);

  return (
    <View style={s`absolute inset-0 justify-between`}>        
      {/* Stats overlay */}
      <View style={[s`absolute top-12 w-full items-center py-2`, {backgroundColor: 'rgba(0,0,0,0.2)'}]}>          
        <Text style={[s`text-white text-base`, {fontWeight: '600'}]}>{`Segment: ${formatLength(currentSegment, unit)}`}</Text>
        <Text style={[s`text-white text-base`, {fontWeight: '600'}]}>{`Area: ${formatLength(area, unit)}`}</Text>
        <Text style={[s`text-white text-base`, {fontWeight: '600'}]}>{`W/B: ${formatLength(width, unit)} x ${formatLength(breadth, unit)}`}</Text>
      </View>

      {/* Action bar */}
      <View
        style={[s`absolute bottom-0 w-full h-14 flex-row justify-around items-center`, {backgroundColor: PRIMARY_COLOR + 'cc'}]}
      >
        <TouchableOpacity onPress={onDrop} style={[s`px-4 py-2 rounded`, {backgroundColor: PRIMARY_LIGHT}]}>          
          <Text style={s`text-white font-semibold`}>Drop</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => {
            useMeasure.getState().reset();
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
          }}
          style={[s`px-4 py-2 rounded`, {backgroundColor: PRIMARY_DARK}]}
        >
          <Text style={s`text-white font-semibold`}>Reset</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={onSave} style={[s`px-4 py-2 rounded`, {backgroundColor: PRIMARY_LIGHT}]}>          
          <Text style={s`text-white font-semibold`}>Save</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={toggleUnit} style={[s`px-4 py-2 rounded`, {backgroundColor: PRIMARY_DARK}]}>          
          <Text style={s`text-white font-semibold`}>{unit === 'm' ? 'Metric' : 'Imperial'}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};
