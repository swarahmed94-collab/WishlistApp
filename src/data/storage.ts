import AsyncStorage from '@react-native-async-storage/async-storage';
export const storage = { async read(){const raw=await AsyncStorage.getItem('shop-v2'); return raw?JSON.parse(raw):null;}, async write(value:unknown){await AsyncStorage.setItem('shop-v2',JSON.stringify(value));} };
