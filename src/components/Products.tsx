import { useProducts } from "../hooks/useProducts";
import type { Category } from "../types/product";
import ProductCart from "./ProductCart";

type Props = {
  category: Category;
}
const Products = ({category}: Props) => {
  const products = useProducts();

  const filtered = category
    ? products.filter(p => p.category === category)
    : products;
  return (
    <div>
      {filtered.map(product => <ProductCart key={product.product_id} product={product} />)}
    </div>
  );
};

export default Products;

// change category Props type from string to Category. so only Category from ../types/product.ts can be received as props.