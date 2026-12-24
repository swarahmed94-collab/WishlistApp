export interface Product { id:number; title:string; price:number; thumbnail:string; rating:number; category:string }
export interface ProductRepository { getProducts(): Promise<Product[]> }
