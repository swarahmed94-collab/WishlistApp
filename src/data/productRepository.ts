import {api} from '../core/api';
import {Product,ProductRepository} from '../domain/product';
export const productRepository:ProductRepository = {
 async getProducts(){const {data}=await api.get<{products:Product[]}>('/products?limit=30'); if(!Array.isArray(data.products)) throw new Error('Invalid response'); return data.products;}
};
