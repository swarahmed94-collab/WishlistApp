import type { Product } from '../../domain/entities/Product';
import type { RawProduct } from '../datasources/RouteRemoteDataSource';
export function mapProduct(p: RawProduct): Product {
  const id = p._id || p.id;
  if (!id || !p.title || typeof p.price !== 'number' || !Number.isFinite(p.price))
    throw new Error('Invalid product response.');
  return {id, title:p.title, price:p.price, thumbnail:p.imageCover || '', rating:p.ratingsAverage || 0, category:p.category?.name || 'Other', description:p.description || ''};
}
