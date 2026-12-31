import { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useCases } from '../../core/dependencies';
import { errorMessage, statusOf } from '../../core/api';
import type { Product } from '../../domain/entities/Product';
import type { Session, Signup } from '../../domain/entities/Session';
import { setSession, setProducts, setWishlist, setCart, type AppDispatch, type RootState } from '../state/store';
export type Tab = 'Home' | 'Cart' | 'Wishlist' | 'Profile';
export function useShopController() {
  const dispatch = useDispatch<AppDispatch>();
  const shop = useSelector((s: RootState) => s.shop);
  const [tab, setTab] = useState<Tab>('Home');
  const [detail, setDetail] = useState<Product | null>(null);
  const [ready, setReady] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const lock = useRef(false);
  const sessionRef = useRef<Session | null>(null);

  function changeSession(session: Session | null) {
    sessionRef.current = session;
    dispatch(setSession(session));
  }
  async function syncAccount(token: string) {
    const [wishlist, cart] = await Promise.allSettled([useCases.wishlist.execute(token), useCases.cart.list(token)]);
    if (wishlist.status === 'fulfilled') dispatch(setWishlist(wishlist.value));
    if (cart.status === 'fulfilled') dispatch(setCart(cart.value));
    if (wishlist.status === 'rejected') throw wishlist.reason;
    if (cart.status === 'rejected') throw cart.reason;
  }
  async function loadAll() {
    const token = sessionRef.current?.token;
    const results = await Promise.allSettled([
      useCases.products.execute().then(p => dispatch(setProducts(p))),
      token ? syncAccount(token) : Promise.resolve()
    ]);
    const failures = results.filter((r): r is PromiseRejectedResult => r.status === 'rejected');
    if (failures.length) throw (failures.find(r => statusOf(r.reason) === 401) || failures[0]).reason;
  }
  async function run(task: () => Promise<void>, success = ''): Promise<boolean> {
    if (lock.current) return false;
    lock.current = true;
    setBusy(true); setError(''); setNotice('');
    try { await task(); if (success) setNotice(success); return true; }
    catch (e) {
      if (statusOf(e) === 401 && sessionRef.current) {
        try { await useCases.auth.signOut(); } catch { /* Still clear in-memory credentials. */ }
        changeSession(null); setTab('Profile'); setDetail(null);
        setError('Session expired. Please sign in again.');
      } else setError(errorMessage(e));
      return false;
    } finally { setBusy(false); lock.current = false; }
  }
  useEffect(() => {
    void run(async () => {
      try { changeSession(await useCases.auth.restore()); await loadAll(); }
      finally { setReady(true); }
    });
  }, []);
  function go(next: Tab) { setTab(next); setDetail(null); setNotice(''); }
  function withSession(action: (token: string) => Promise<void>, message: string) {
    const token = sessionRef.current?.token;
    if (!token) { go('Profile'); setNotice('Sign in to access your wishlist and cart.'); return; }
    void run(() => action(token), message);
  }
  function favorite(product: Product) {
    const remove = shop.wishlist.some(p => p.id === product.id);
    withSession(async token => {
      const items = remove
        ? await useCases.removeFavorite.execute(token, product.id)
        : await useCases.addFavorite.execute(token, product.id);
      dispatch(setWishlist(items));
    }, remove ? 'Removed from wishlist' : 'Added to wishlist');
  }
  function add(product: Product) {
    withSession(async token => { dispatch(setCart(await useCases.cart.add(token, product.id))); }, 'Added to cart');
  }
  function quantity(product: Product, count: number) {
    withSession(async token => { dispatch(setCart(await useCases.cart.changeQuantity(token, product.id, count))); }, 'Cart updated');
  }
  async function signIn(email: string, password: string) {
    return run(async () => { const session = await useCases.auth.signIn(email, password); changeSession(session); go('Home'); await syncAccount(session.token); }, 'Signed in successfully');
  }
  async function signUp(input: Signup) {
    return run(async () => { const session = await useCases.auth.signUp(input); changeSession(session); go('Home'); await syncAccount(session.token); }, 'Account created');
  }
  function signOut() { void run(async () => { await useCases.auth.signOut(); changeSession(null); go('Profile'); }, 'Signed out'); }
  function refresh() { void run(loadAll); }
  return {...shop, tab, detail, ready, busy, error, notice, go, setDetail, favorite, add, quantity, signIn, signUp, signOut, refresh};
}
export type ShopController = ReturnType<typeof useShopController>;
