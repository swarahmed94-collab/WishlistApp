import * as SecureStore from 'expo-secure-store';
import {Session} from '../domain/product';
const key='route-shop-session-v1';
export const storage={
 async read():Promise<Session|null>{const raw=await SecureStore.getItemAsync(key);return raw?JSON.parse(raw):null;},
 async write(session:Session){await SecureStore.setItemAsync(key,JSON.stringify(session));},
 async clear(){await SecureStore.deleteItemAsync(key);}
};
