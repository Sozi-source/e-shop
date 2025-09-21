import { Productprops } from "@/interfaces"
import { useState, useEffect, useContext } from "react"
import { useRouter } from "next/router"
import Image from "next/image"
import {useCart } from "@/context/CartContext"

export default function ProductDetails(){

    const[product, setProduct]=useState<Productprops|null>(null)
    const[loading, setLoading]=useState(true)
    const {addToCart}= useCart()

    const router= useRouter()
    const {id}=router.query

    useEffect(()=>{
        if(!id) return;
        const fetchProductsDetails=async()=>{

        try {
        setLoading(true)

        const response = await fetch(`https://dummyjson.com/products/${id}`)
        const data = await response.json()
        setProduct(data)
        console.log(data)
            
        } catch (error) {
            console.error("error fetching product") 
        }finally{
         setLoading(false)
        }
        
        }
    fetchProductsDetails()
    },[id])

    if(loading) return <p className="text-blue-500 font-bold">Loading...</p>
    if(!product)return <p>Products not found</p>  
    
    
return(
        <div className="max-w-5xl mx-auto bg-white rounded-xl shadow-md p-6 sm:p-10 mt-6">
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        
        <div>
        <div className="relative w-full h-64 sm:h-80 md:h-[400px]">
        </div>
        
      

        </div>
        <div className="space-y-4">
            <h3 className="text-2xl sm:text-3xl font-bold text-gray-900"> {product.name}</h3>
            <p className="text-gray-500 text-sm sm:text-base">{product.description} {product.category.description} </p>
            <p className="text-gray-700 text-sm sm:text-base leading-relaxed">{product.price} </p>


         {/* Action */}
       <div className="flex gap-4 mt-4">
        <button className="flex-1 bg-yellow-600 hover:bg-yellow-700 text-white py-2 rounded-lg transition" onClick={()=>addToCart(product)}>
          Add to Cart</button>
        <button className="flex-1 bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg transition">
          Buy Now</button>
    </div>
    </div>
    </div>
    </div>
    )
}