import { Link } from "react-router";
import type { Product } from "../types/product";

type Props = {
  product: Product;
}

const Product = ({product}: Props) => {
  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    e.currentTarget.src = "/placeholder-image.jpg";
  }
  return (
    <div>
      <img
      className="w-full h-full object-cover"
      src={product.product_image}
      alt={`Image of a ${product.product_title}`}
      onError={handleImageError}
       />
      <h3>{product.product_title}</h3>
      <p>${product.price}</p>

      <Link to={`/product/${product.product_id}`}><button>View Details</button></Link>
    </div>
  );
};

export default Product;

// Handle error if the product image goes missing.