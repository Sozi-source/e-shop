import { CartContextprops, productsProps } from "@/interfaces";
import { createContext, ReactNode, useContext, useState } from "react";


export const CartContext= createContext<CartContextprops|null>(null)

export const useCart =()=>{
    const context= useContext(CartContext)
    if(!context) throw new Error("Wrap the components inside the CartProvider")
        return context;
}

export const CartProvider=({children}:{children:ReactNode})=>{
    const[cart, setCart]= useState<productsProps[]>([])

    const addToCart=(item:productsProps)=>{
    setCart((prev)=>[...prev, item])
}

 const removeFromCart =(id:number)=>{
        setCart((prev)=>prev.filter((product)=>product.id !==id))
    }



return(
    <CartContext.Provider value={{cart, addToCart, removeFromCart}}>
        {children}
    </CartContext.Provider>
)
}



