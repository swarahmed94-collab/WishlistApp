import * as SecureStore from 'expo-secure-store';
import type { Session } from '../../domain/entities/Session';
import type { SessionRepository } from '../../domain/repositories/ShopRepositories';
const key = 'route-shop-session-v1';
export const sessions: SessionRepository = {
  async read() {
    const raw = await SecureStore.getItemAsync(key);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Session;
    if (!parsed.token || !parsed.user?.email) { await SecureStore.deleteItemAsync(key); return null; }
    return parsed;
  },
  async write(session) { await SecureStore.setItemAsync(key, JSON.stringify(session)); },
  async clear() { await SecureStore.deleteItemAsync(key); }
};
