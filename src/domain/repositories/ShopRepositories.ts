import type { Product } from '../entities/Product';
import type { Session, Signup } from '../entities/Session';
import type { Cart } from '../entities/Cart';
export interface ProductRepository { list(): Promise<Product[]> }
export interface AuthRepository {
  signIn(email: string, password: string): Promise<Session>;
  signUp(input: Signup): Promise<Session>;
}
export interface SessionRepository {
  read(): Promise<Session | null>;
  write(session: Session): Promise<void>;
  clear(): Promise<void>;
}
export interface WishlistRepository {
  list(token: string): Promise<Product[]>;
  add(token: string, id: string): Promise<void>;
  remove(token: string, id: string): Promise<void>;
}
export interface CartRepository {
  list(token: string): Promise<Cart>;
  add(token: string, id: string): Promise<void>;
  update(token: string, id: string, count: number): Promise<void>;
  remove(token: string, id: string): Promise<void>;
}
