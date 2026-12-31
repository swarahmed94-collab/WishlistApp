import type { ProductRepository } from '../repositories/ShopRepositories';
export class GetProducts {
  constructor(private readonly repository: ProductRepository) {}
  execute() { return this.repository.list(); }
}
