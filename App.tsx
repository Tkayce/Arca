import { NavigationContainer } from '@react-navigation/native';
import React from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { s } from 'react-native-wind';
import BottomNav from './app/navigation/BottomNav';

export default function App() {
  return (
    <GestureHandlerRootView style={s`flex-1`}>
      <NavigationContainer>
        <BottomNav />
      </NavigationContainer>
    </GestureHandlerRootView>
  );
}
