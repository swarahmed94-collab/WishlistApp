import type { CartRepository } from '../../domain/repositories/ShopRepositories';
import { routeRemote } from '../datasources/RouteRemoteDataSource';
import { mapProduct } from './ProductMapper';
export const cart: CartRepository = {
  async list(token) {
    const data = await routeRemote.cart(token);
    const lines = await Promise.all(data.products.map(async line => {
      const raw = line.product;
      const id = typeof raw === 'string' ? raw : raw._id || raw.id;
      if (!id) throw new Error('Invalid cart product.');
      const full = typeof raw !== 'string' && raw.title && raw.imageCover && typeof raw.price === 'number' ? raw : await routeRemote.product(id);
      return {product: mapProduct(full), count: line.count, price: line.price};
    }));
    return {lines, total: data.totalCartPrice};
  },
  add: routeRemote.addCart, update: routeRemote.updateCart, remove: routeRemote.removeCart
};
