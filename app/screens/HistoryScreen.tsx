import React from 'react';
import { FlatList, Text, View } from 'react-native';
import { s } from 'react-native-wind';
import { useMeasure } from '../store/useMeasure';
import { computeArea } from '../utils/polygon';
import { formatLength } from '../utils/units';

export default function HistoryScreen() {
  const history = useMeasure((s: any) => s.history);

  return (
    <View style={s`flex-1 p-4 bg-[#f5f5f5]`}>      
      <Text style={s`text-2xl font-bold text-[#222] mb-3`}>History</Text>
      {history.length === 0 ? (
        <Text style={s`text-lg text-[#555] text-center mt-8`}>No history yet.</Text>
      ) : (
        <FlatList
          data={history}
          keyExtractor={(item) => item.timestamp.toString()}
          renderItem={({ item }) => {
            const area = item.points.length >= 3 ? computeArea(item.points) : 0;
            const unit = useMeasure.getState().unit;
            return (
              <View style={s`py-3 border-b border-gray-300`}>
                <Text style={s`text-base text-[#222]`}>{new Date(item.timestamp).toLocaleString()}</Text>
                <Text style={s`text-base text-[#222]`}>Points: {item.points.length}</Text>
                <Text style={s`text-base text-[#222]`}>Area: {formatLength(area, unit)}</Text>
              </View>
            );
          }}
        />
      )}
    </View>
  );
}

