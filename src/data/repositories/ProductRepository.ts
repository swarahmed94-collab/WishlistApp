import type { ProductRepository } from '../../domain/repositories/ShopRepositories';
import { routeRemote } from '../datasources/RouteRemoteDataSource';
import { mapProduct } from './ProductMapper';
export const products: ProductRepository = {
  async list() { return (await routeRemote.products()).map(mapProduct); }
};
