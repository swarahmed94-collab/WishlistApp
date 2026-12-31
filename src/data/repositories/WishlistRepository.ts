import type { WishlistRepository } from '../../domain/repositories/ShopRepositories';
import { routeRemote } from '../datasources/RouteRemoteDataSource';
import { mapProduct } from './ProductMapper';
export const wishlist: WishlistRepository = {
  async list(token) { return (await routeRemote.wishlist(token)).map(mapProduct); },
  add: routeRemote.addWishlist,
  remove: routeRemote.removeWishlist
};
