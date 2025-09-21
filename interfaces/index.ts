// interfaces/product.ts

import { CartContext } from "@/context/CartContext";

export interface Categoryprops {
  id: number;
  name: string;
  description: string;
}

export interface Productprops {
  id: number;
  category: Categoryprops;
  name: string;
  description: string;
  price: string;        // you can also use number if API guarantees numeric
  created_at: string;   // keep as string since it's an ISO date
}

export interface CartContextprops{
  addToCart:(product:Productprops)=>void;
  removeFromCart: (id:number)=>void;
  cart: Productprops[]

}