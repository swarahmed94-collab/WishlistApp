import { products } from '../data/repositories/ProductRepository';
import { wishlist } from '../data/repositories/WishlistRepository';
import { cart } from '../data/repositories/CartRepository';
import { authentication } from '../data/repositories/AuthRepository';
import { sessions } from '../data/datasources/SecureSessionStore';
import { GetProducts } from '../domain/usecases/GetProducts';
import { GetWishlist, AddToWishlist, RemoveFromWishlist } from '../domain/usecases/WishlistUseCases';
import { AuthUseCases } from '../domain/usecases/AuthUseCases';
import { CartUseCases } from '../domain/usecases/CartUseCases';
export const useCases = {
  products: new GetProducts(products),
  wishlist: new GetWishlist(wishlist),
  addFavorite: new AddToWishlist(wishlist),
  removeFavorite: new RemoveFromWishlist(wishlist),
  auth: new AuthUseCases(authentication, sessions),
  cart: new CartUseCases(cart)
};
