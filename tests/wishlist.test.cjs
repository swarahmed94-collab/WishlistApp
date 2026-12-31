const test = require('node:test');
const assert = require('node:assert/strict');
const {GetWishlist, AddToWishlist, RemoveFromWishlist} = require('../.test-build/domain/usecases/WishlistUseCases');
const {CartUseCases} = require('../.test-build/domain/usecases/CartUseCases');
const {AuthUseCases} = require('../.test-build/domain/usecases/AuthUseCases');
const {api,errorMessage} = require('../.test-build/core/api');
const {wishlist} = require('../.test-build/data/repositories/WishlistRepository');
const {cart} = require('../.test-build/data/repositories/CartRepository');
const {products} = require('../.test-build/data/repositories/ProductRepository');
const {authentication} = require('../.test-build/data/repositories/AuthRepository');
const product={_id:'p1', title:'Shawl', price:149, imageCover:'https://example.com/image.jpg',ratingsAverage:4.2,category:{name:'Fashion'}};
const token='test-token-not-real';
test('wishlist use cases use server results, add and remove correctly',async()=>{
 let items=[]; const calls=[];
 const repo={list:async t=>{calls.push(['get',t]);return [...items]},add:async(t,id)=>{calls.push(['add',t,id]);items=[{id}]},remove:async(t,id)=>{calls.push(['remove',t,id]);items=[]}};
 assert.deepEqual(await new GetWishlist(repo).execute(token),[]);
 assert.deepEqual(await new AddToWishlist(repo).execute(token,'p1'),[{id:'p1'}]);
 assert.deepEqual(await new RemoveFromWishlist(repo).execute(token,'p1'),[]);
 assert.deepEqual(calls,[['get',token],['add',token,'p1'],['get',token],['remove',token,'p1'],['get',token]]);
});
test('failed wishlist mutation does not pretend to succeed',async()=>{
 let read=false;const repo={list:async()=>{read=true;return []},add:async()=>{throw Error('offline')},remove:async()=>{}};
 await assert.rejects(new AddToWishlist(repo).execute(token,'p1'),/offline/);assert.equal(read,false);
});
test('cart quantity zero removes and positive values update; invalid is rejected',async()=>{
 const calls=[];const repo={list:async()=>({lines:[],total:0}),add:async()=>{},update:async(t,id,n)=>calls.push(['update',n]),remove:async()=>calls.push(['remove'])};
 const use=new CartUseCases(repo);await use.changeQuantity(token,'p1',2);await use.changeQuantity(token,'p1',0);
 await assert.rejects(use.changeQuantity(token,'p1',-1),/Invalid quantity/);
 assert.deepEqual(calls,[['update',2],['remove']]);
});
test('authentication saves session without saving password; invalid registration rejected',async()=>{
 let saved=null;const session={token,user:{name:'Test',email:'test@example.com'}};
 const use=new AuthUseCases({signIn:async()=>session,signUp:async()=>session},{read:async()=>saved,write:async s=>{saved=s},clear:async()=>{saved=null}});
 await assert.rejects(use.signUp({name:'T',email:'a@b.c',phone:'01000000000',password:'123456',rePassword:'wrong'}),/matching passwords/);
 assert.deepEqual(await use.signIn('test@example.com','password'),session);assert.deepEqual(saved,session);await use.signOut();assert.equal(saved,null);
});
test('Route API adapters send expected endpoints, payloads, and token headers',async()=>{
 const prev=api.defaults.adapter;const requests=[];
 api.defaults.adapter=async config=>{
  requests.push({method:config.method,url:config.url,token:config.headers.get('token'),body:config.data?JSON.parse(config.data):null});
  let data={};
  if(config.method==='get'&&config.url==='/products')data={data:[product]};
  if(config.method==='get'&&config.url==='/wishlist')data={data:[product]};
  if(config.method==='get'&&config.url==='/cart')data={data:{products:[{product:'p1',count:2,price:149}],totalCartPrice:298}};
  if(config.method==='get'&&config.url==='/products/p1')data={data:product};
  if(config.url==='/auth/signin'||config.url==='/auth/signup')data={token,user:{name:'Test',email:'test@example.com'}};
  return {data,status:200,statusText:'OK',headers:{},config};
 };
 try{
  assert.equal(api.defaults.baseURL,'https://ecommerce.routemisr.com/api/v1');
  assert.equal((await products.list())[0].id,'p1');
  await authentication.signIn('test@example.com','not-real');
  await authentication.signUp({name:'T',email:'test@example.com',phone:'01000000000',password:'not-real',rePassword:'not-real'});
  await wishlist.add(token,'p1');assert.equal((await wishlist.list(token))[0].title,'Shawl');await wishlist.remove(token,'p1');
  await cart.add(token,'p1');await cart.update(token,'p1',2);assert.equal((await cart.list(token)).total,298);await cart.remove(token,'p1');
  for(const r of requests.filter(r=>r.url.startsWith('/wishlist')||r.url.startsWith('/cart')))assert.equal(r.token,token);
  assert.deepEqual(requests.find(r=>r.method==='post'&&r.url==='/wishlist').body,{productId:'p1'});
  assert.deepEqual(requests.find(r=>r.method==='put'&&r.url==='/cart/p1').body,{count:2});
  assert.ok(requests.some(r=>r.method==='delete'&&r.url==='/wishlist/p1'));
  assert.ok(requests.some(r=>r.method==='delete'&&r.url==='/cart/p1'));
 }finally{api.defaults.adapter=prev;}
});
test('network error produces human-readable fallback',()=>{
 assert.equal(errorMessage(new Error('offline')),'offline');
 assert.equal(errorMessage(null),'Something went wrong. Please try again.');
});
