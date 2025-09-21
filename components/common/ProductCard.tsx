import { Productprops } from "@/interfaces";
import Image from "next/image";
import Link from "next/link";

interface productCardProps{
    product: Productprops
}
const ProductCard:React.FC<productCardProps>=({product})=>{
    

    return(
        <div>
        <div>
            <h3>{product.name} </h3>
            <p>{product.category.name}-{product.category.description} </p>
            <p>$ {product.price} </p>
            <p>Stock: {product.created_at} </p>
        </div>
        <Link href={`/products/${product.id}`} 
        className="bg-blue-400 hover:bg-blue-500 text-white p-2 rounded-md">View details</Link>
        </div>
    )
}
export default ProductCard;