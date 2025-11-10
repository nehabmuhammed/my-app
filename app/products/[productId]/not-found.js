"use client"
import { usePathname } from "next/navigation"

export default function NotFound() {
    const pathName = usePathname()
    const productId = pathName.split("/")[2]
    console.log(productId)
    
    return(
        <div>
           <h2>Product Exceeded {productId} not found</h2>
        </div>
    )
}