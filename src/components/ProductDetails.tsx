import { useLoaderData } from "react-router";
import type { Product } from "../types/product";

const ProductDetails = () => {
  const product = useLoaderData() as Product;

  if(!product) return <p>Not found</p>

  return (
    <div>
      <h2>{product.product_title}</h2>
      <p>{product.description}</p>
      <p>{product.price}</p>
    </div>
  );
};

export default ProductDetails;