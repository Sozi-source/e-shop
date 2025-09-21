import React from "react";
import { useCart } from "@/context/CartContext";
import { useRouter } from "next/router";
import Image from "next/image";



const Cart: React.FC = () => {
const{cart, removeFromCart}=useCart()
const router = useRouter();

return(
    <div className="bg-gray-100 min-h-screen mt-5">
        <div className="max-w-4xl mx-auto p-6 shadow bg-white">
        <h3 className="text-2xl font-bold mb-6">Cart ({cart.length})</h3>
        {cart.length===0?(
            <p>Your cart is empty</p>
        ):(
            <div>
                {cart.map((item, index)=>(
                    <div key={index} className="flex items-center gap-4 border-b-1">
                        <div>
                            <Image src={item.thumbnail} 
                            alt={item.title} 
                            height={100} 
                            width={100} className="object-cover rounded-md"/>
                        </div>

                        <div className="flex-1">
                            <h4 className="font-medium">{item.title} </h4>
                            <p className="text-sm text-gray-500">{item.price} </p>

                        <button onClick={()=>removeFromCart(item.id)} className="mt-3 text-red-500 font-extrabold hover:text-red-700">Remove</button>
                        </div>
                    </div>
                ))}

                {/* checkout */}
                {cart.length >0 &&(
                    <div className="mt-6">
                    <button className="w-full bg-yellow-500 hover:bg-yellow-600 text-white py-3 rounded-lg font-semibold">
                    Proceed to Checkout
                    </button>
                    </div>
                )}
            </div>
        )}
 </div>
    </div>
)
};

export default Cart;