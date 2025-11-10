
import { notFound } from "next/navigation";


export default async function ProductDetails({params}) {
    const {productId} = await params;
    console.log(params)
    if(parseInt(productId)>1000){
        notFound()
    }
    return <>
    
    <h1>Details about the product {productId}</h1>
    </>
}