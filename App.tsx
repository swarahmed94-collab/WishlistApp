import React from 'react';
import {Provider} from 'react-redux';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {store} from './src/presentation/store';
import ShopScreen from './src/presentation/ShopScreen';
export default function App(){return <Provider store={store}><SafeAreaProvider><ShopScreen/></SafeAreaProvider></Provider>}
