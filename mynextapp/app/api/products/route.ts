const products = [
  { id: 1, name: "Basic React", price: 500 },
  { id: 2, name: "Basic Golang", price: 300 },
  { id: 3, name: "Basic Express", price: 200 },
]; 

export async function GET() {
    return Response.json({
        success:true,
        data: products
    })
    
}
