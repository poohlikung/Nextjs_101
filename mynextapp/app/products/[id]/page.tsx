import React from "react";
export const instant = false;
type ProductDetailPageProps = {
  params: Promise<{
    id: string;
  }>;
};
const ProductDetailPage = async ({ params }: ProductDetailPageProps) => {
  const { id } = await params;
  
  return <main className="p-8">
    <h1 className="text-3xl font-bold">รายละเอียดสินค้า</h1>
    <p className="mt-4">Product Name: {id}</p>
    <p className="mt-4">Product ID: {id}</p>

    
  </main>;
};

export default ProductDetailPage;
