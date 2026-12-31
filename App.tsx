import React from 'react';
import { Provider } from 'react-redux';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { store } from './src/presentation/state/store';
import ShopNavigator from './src/presentation/navigation/ShopNavigator';
export default function App() {
  return <Provider store={store}><SafeAreaProvider><ShopNavigator/></SafeAreaProvider></Provider>;
}
