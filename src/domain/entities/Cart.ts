import type { Product } from './Product';
export interface CartLine { product: Product; count: number; price: number }
export interface Cart { lines: CartLine[]; total: number }
