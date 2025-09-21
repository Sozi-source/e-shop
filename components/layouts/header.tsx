import { useCart } from "@/context/CartContext";
import { ShoppingCart } from "lucide-react";
import { useRouter } from "next/router";


const Header: React.FC=()=>{
const {cart}=useCart()
const router= useRouter()

    return(
        <div className="w-full flex justify-between p-4 bg-white shadow fixed top-0">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-yellow-500 tracking-wide cursor-pointer" onClick={()=>router.push("/")}>SHOPLY</h1>
            <div className="relative flex items-center">
            <ShoppingCart className="w-10 h-8 text-gray-700 cursor-pointer" onClick={()=>router.push("/cart")}/>
            {cart.length >0 &&(
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                   {cart.length}
                </span>
            )}
            
            </div>
        </div>
    )
}
export default Header;