import React from "react";
import Link from "next/link";
type Product = {
  id: number;
  name: string;
  price: number;
};
async function getProducts(): Promise<Product[]> {
  return [
    { id: 1, name: "Basic React", price: 500 },
    { id: 2, name: "Basic Golang", price: 300 },
    { id: 3, name: "Basic Express", price: 200 },
  ];
}

const ProductsPage = async () => {
  const products = await getProducts();

  return (
    <main className="p-8">
      <h1
        className="text-3xl font-bold
        "
      >
        รายการสินค้า
      </h1>
      <div className="mt-6 grid gap-4">
        {products.map((item) => (
          <div
            key={item.id}
            className="
                rounded-lg border p-4"
          >
            <h2 className="text-xl font-semibold">{item.name}</h2>
            <p className="text-md font-semibold">{item.price} บาท</p>

            <Link href={`/products/${item.id}`} className="mt-4 inline-block rounded bg-black px-4 py-2 text-white">ดูรายละเอียด</Link>
          </div>
        ))}
      </div>
    </main>
  );
};

export default ProductsPage;
