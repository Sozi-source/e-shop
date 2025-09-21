import { Productprops } from "@/interfaces"
import { useState, useEffect } from "react"
import ProductCard from "@/components/common/ProductCard"
import { useCart } from "@/context/CartContext"
import Cart from "../cart"

export default function ProductsPage(){

    const[products, setProducts]=useState<Productprops[]>([])
    const[loading, setLoading]=useState(true)
    const{cart}= useCart()

    useEffect(()=>{
        const fetchProducts=async()=>{

        try {
        setLoading(true)

        const response = await fetch("https://alx-project-nexus-o9nx.onrender.com/api/products/")
        const data = await response.json()
        setProducts(data.results)
        console.log(data.results)
            
        } catch (error) {
            console.error("error fetching products") 
        }finally{
         setLoading(false)
        }
        
        }
    fetchProducts()
    },[])

    if(loading) return <p className="m-5 text-blue-500 font-bold animate-bounce [animation-delay:-0.2s">Loading...</p>
     
    
return(
        <div className="flex w-full ">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 m-8">
            {products.map((product)=>(
            <ProductCard key={product.id} product={product} />    
        ))}
        </div>
        </div>
    )
}