import type { CartRepository } from '../repositories/ShopRepositories';
export class CartUseCases {
  constructor(private readonly repository: CartRepository) {}
  list(token: string) { return this.repository.list(token); }
  async add(token: string, id: string) {
    await this.repository.add(token, id);
    return this.repository.list(token);
  }
  async changeQuantity(token: string, id: string, count: number) {
    if (!Number.isInteger(count) || count < 0) throw new Error('Invalid quantity');
    if (count === 0) await this.repository.remove(token, id);
    else await this.repository.update(token, id, count);
    return this.repository.list(token);
  }
}
