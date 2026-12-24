import {configureStore,createSlice,createAsyncThunk,PayloadAction} from '@reduxjs/toolkit';
import {Product} from '../domain/product';
import {productRepository} from '../data/productRepository';
import {errorMessage} from '../core/api';
export const loadProducts=createAsyncThunk('shop/load',async(_, {rejectWithValue})=>{try{return await productRepository.getProducts()}catch(e){return rejectWithValue(errorMessage(e))}});
interface State {products:Product[]; saved:number[]; cart:Record<number,number>; loading:boolean; error:string|null; initialized:boolean}
const initialState:State={products:[],saved:[],cart:{},loading:false,error:null,initialized:false};
const slice=createSlice({name:'shop',initialState,reducers:{restore(s,a:PayloadAction<{saved:number[];cart:Record<number,number>}>){s.saved=a.payload.saved;s.cart=a.payload.cart},decrease(s,a:PayloadAction<number>){if(s.cart[a.payload]>1)s.cart[a.payload]--;else delete s.cart[a.payload]},toggleSaved(s,a:PayloadAction<number>){s.saved=s.saved.includes(a.payload)?s.saved.filter(id=>id!==a.payload):[...s.saved,a.payload]},addToCart(s,a:PayloadAction<number>){s.cart[a.payload]=(s.cart[a.payload]||0)+1},removeFromCart(s,a:PayloadAction<number>){delete s.cart[a.payload]}},extraReducers:b=>{b.addCase(loadProducts.pending,s=>{s.loading=true;s.error=null}).addCase(loadProducts.fulfilled,(s,a)=>{s.loading=false;s.products=a.payload;s.initialized=true}).addCase(loadProducts.rejected,(s,a)=>{s.loading=false;s.error=String(a.payload||'Unable to load products')})}});
export const {restore,decrease,toggleSaved,addToCart,removeFromCart}=slice.actions;
export const store=configureStore({reducer:{shop:slice.reducer}});
export type RootState=ReturnType<typeof store.getState>; export type AppDispatch=typeof store.dispatch;
