import {api,auth,statusOf} from '../core/api';
import {Cart,Product,Session,ShopRepository,Signup} from '../domain/product';
type RawProduct={_id?:string;id?:string;title?:string;price?:number;imageCover?:string;ratingsAverage?:number;category?:{name?:string};description?:string};
export function mapProduct(p:RawProduct):Product{
 const id=p._id||p.id;
 if(!id||!p.title||typeof p.price!=='number')throw new Error('Invalid product response');
 return {id,title:p.title,price:p.price,thumbnail:p.imageCover||'',rating:p.ratingsAverage||0,category:p.category?.name||'Other',description:p.description||''};
}
function sessionFrom(data:Session):Session{
 if(!data.token||!data.user?.email)throw new Error('Invalid login response.');
 return {token:data.token,user:data.user};
}
export const shopRepository:ShopRepository={
 async products(){const {data}=await api.get<{data:RawProduct[]}>('/products',{params:{limit:100}});return data.data.map(mapProduct);},
 async signIn(email,password){const {data}=await api.post<Session>('/auth/signin',{email,password});return sessionFrom(data);},
 async signUp(input:Signup){const {data}=await api.post<Session>('/auth/signup',input);return sessionFrom(data);},
 async wishlist(token){const {data}=await api.get<{data:RawProduct[]}>('/wishlist',auth(token));return data.data.map(mapProduct);},
 async toggleWishlist(token,id,remove){if(remove)await api.delete('/wishlist/'+encodeURIComponent(id),auth(token));else await api.post('/wishlist',{productId:id},auth(token));},
 async cart(token):Promise<Cart>{
  try{
   const {data}=await api.get<{data:{products:{product:RawProduct|string;count:number;price:number}[];totalCartPrice:number}}>('/cart',auth(token));
   const lines=await Promise.all(data.data.products.map(async line=>{
    const raw=line.product;
    // Legacy cart responses may contain only partial product fields.
    const id=typeof raw==='string'?raw:raw._id||raw.id;
    if(!id)throw new Error('Invalid cart product.');
    const full=typeof raw!=='string'&&raw.title&&typeof raw.price==='number'&&raw.imageCover?raw:(await api.get<{data:RawProduct}>('/products/'+encodeURIComponent(id))).data.data;
    return {product:mapProduct(full),count:line.count,price:line.price};
   }));
   return {lines,total:data.data.totalCartPrice};
  }catch(e){
   if(statusOf(e)===404 && typeof e==='object' && e!==null && 'config' in e && (e.config as {url?:string})?.url==='/cart')return {lines:[],total:0};
   throw e;
  }
 },
 async addCart(token,id){await api.post('/cart',{productId:id},auth(token));},
 async changeCart(token,id,count){if(count<=0)await api.delete('/cart/'+encodeURIComponent(id),auth(token));else await api.put('/cart/'+encodeURIComponent(id),{count},auth(token));}
};
