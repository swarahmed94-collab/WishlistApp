import {configureStore,createSlice,PayloadAction} from '@reduxjs/toolkit';
import type {Cart} from '../../domain/entities/Cart';
import type {Product} from '../../domain/entities/Product';
import type {Session} from '../../domain/entities/Session';
interface State {session:Session|null;products:Product[];wishlist:Product[];cart:Cart}
const initialState:State={session:null,products:[],wishlist:[],cart:{lines:[],total:0}};
const slice=createSlice({name:'shop',initialState,reducers:{
 setSession(s,a:PayloadAction<Session|null>){s.session=a.payload;s.wishlist=[];s.cart={lines:[],total:0};},
 setProducts(s,a:PayloadAction<Product[]>){s.products=a.payload;},
 setWishlist(s,a:PayloadAction<Product[]>){s.wishlist=a.payload;},
 setCart(s,a:PayloadAction<Cart>){s.cart=a.payload;}
}});
export const {setSession,setProducts,setWishlist,setCart}=slice.actions;
export const store=configureStore({reducer:{shop:slice.reducer}});
export type RootState=ReturnType<typeof store.getState>;
export type AppDispatch=typeof store.dispatch;
