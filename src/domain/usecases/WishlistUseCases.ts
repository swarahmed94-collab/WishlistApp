import type { WishlistRepository } from '../repositories/ShopRepositories';
export class GetWishlist {
  constructor(private readonly repository: WishlistRepository) {}
  execute(token: string) { return this.repository.list(token); }
}
export class AddToWishlist {
  constructor(private readonly repository: WishlistRepository) {}
  async execute(token: string, id: string) {
    await this.repository.add(token, id);
    return this.repository.list(token);
  }
}
export class RemoveFromWishlist {
  constructor(private readonly repository: WishlistRepository) {}
  async execute(token: string, id: string) {
    await this.repository.remove(token, id);
    return this.repository.list(token);
  }
}
