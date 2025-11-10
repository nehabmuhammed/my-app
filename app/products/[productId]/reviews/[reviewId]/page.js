export default async function ReviewId({params}) {
    const {productId,reviewId} = await params
    return <>
    <h1>productId{productId} reviewId {reviewId}</h1>
    </> 
}