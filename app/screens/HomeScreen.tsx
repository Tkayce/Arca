import React from 'react';
import { Text, View } from 'react-native';
import { s } from 'react-native-wind';
import ARView from '../components/ARScene';
import { BACKGROUND } from '../theme';

export default function HomeScreen() {
  return (
    <View style={[s`flex-1`, { backgroundColor: BACKGROUND }]}>      
      {/* title overlay */}
      <View style={s`absolute top-10 left-5 z-10`}>        
        <Text style={s`text-white text-xl font-bold`}>Arca</Text>
      </View>
      <ARView />
    </View>
  );
}
