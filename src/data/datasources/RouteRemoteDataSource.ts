import { api, auth, statusOf } from '../../core/api';
import type { Session, Signup } from '../../domain/entities/Session';
export type RawProduct = {
  _id?: string; id?: string; title?: string; price?: number; imageCover?: string;
  ratingsAverage?: number; category?: { name?: string }; description?: string;
};
type CartResponse = { data: { products: { product: RawProduct | string; count: number; price: number }[]; totalCartPrice: number } };
export const routeRemote = {
  async products() { const {data} = await api.get<{data: RawProduct[]}>('/products', {params: {limit: 100}}); return data.data; },
  async product(id: string) { const {data} = await api.get<{data: RawProduct}>('/products/' + encodeURIComponent(id)); return data.data; },
  async signIn(email: string, password: string) { const {data} = await api.post<Session>('/auth/signin', {email, password}); return data; },
  async signUp(input: Signup) { const {data} = await api.post<Session>('/auth/signup', input); return data; },
  async wishlist(token: string) { const {data} = await api.get<{data: RawProduct[]}>('/wishlist', auth(token)); return data.data; },
  async addWishlist(token: string, id: string) { await api.post('/wishlist', {productId: id}, auth(token)); },
  async removeWishlist(token: string, id: string) { await api.delete('/wishlist/' + encodeURIComponent(id), auth(token)); },
  async cart(token: string) {
    try { const {data} = await api.get<CartResponse>('/cart', auth(token)); return data.data; }
    catch (e) { if (statusOf(e) === 404) return {products: [], totalCartPrice: 0}; throw e; }
  },
  async addCart(token: string, id: string) { await api.post('/cart', {productId: id}, auth(token)); },
  async updateCart(token: string, id: string, count: number) { await api.put('/cart/' + encodeURIComponent(id), {count}, auth(token)); },
  async removeCart(token: string, id: string) { await api.delete('/cart/' + encodeURIComponent(id), auth(token)); },
};
