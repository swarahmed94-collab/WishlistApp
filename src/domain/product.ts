export interface Product {
 id:string; title:string; price:number; thumbnail:string; rating:number; category:string; description:string;
}
export interface User {name:string; email:string; role?:string}
export interface Session {token:string; user:User}
export interface CartLine {product:Product; count:number; price:number}
export interface Cart {lines:CartLine[]; total:number}
export interface Signup {name:string; email:string; phone:string; password:string; rePassword:string}
export interface ShopRepository {
 products():Promise<Product[]>;
 signIn(email:string,password:string):Promise<Session>;
 signUp(input:Signup):Promise<Session>;
 wishlist(token:string):Promise<Product[]>;
 toggleWishlist(token:string,id:string,remove:boolean):Promise<void>;
 cart(token:string):Promise<Cart>;
 addCart(token:string,id:string):Promise<void>;
 changeCart(token:string,id:string,count:number):Promise<void>;
}
