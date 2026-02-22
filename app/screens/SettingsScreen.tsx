import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useMeasure } from '../store/useMeasure';
import { PRIMARY_COLOR, BACKGROUND } from '../theme';
import { s } from 'react-native-wind';
import * as Haptics from 'expo-haptics';

export default function SettingsScreen() {
  const unit = useMeasure((s: any) => s.unit);
  const toggleUnit = useMeasure((s: any) => s.toggleUnit);
  const clearHistory = useMeasure((s: any) => s.clearHistory);

  return (
    <View style={s`flex-1 p-4 bg-[#f5f5f5]`}>      
      <Text style={s`text-2xl font-bold text-[#222] mb-4`}>Settings</Text>
      <Text style={s`text-base text-[#333] mb-2`}>Units</Text>
      <TouchableOpacity
        onPress={() => {
          toggleUnit();
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
        }}
        style={[s`px-3 py-2 rounded`, { backgroundColor: PRIMARY_COLOR }]}
      >
        <Text style={s`text-white text-center`}>{unit === 'm' ? 'Metric' : 'Imperial'}</Text>
      </TouchableOpacity>

      <Text style={s`text-base text-[#333] mt-6 mb-2`}>History</Text>
      <TouchableOpacity
        onPress={() => {
          clearHistory();
          Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        }}
        style={[s`px-3 py-2 rounded`, { backgroundColor: '#e74c3c' }]}
      >
        <Text style={s`text-white text-center`}>Clear History</Text>
      </TouchableOpacity>
    </View>
  );
}
