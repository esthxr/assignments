import { Link } from "react-router";
import type { Product } from "../types/types";

type Props = {
  product: Product;
  onAddToCart: (product: Product) => void;
};

export default function ProductCart({ product, onAddToCart }: Props) {
  return (
    <Link
      to={`products/${product.id}`}
      key={product.id}
      className="border border-gray-200 p-4 rounded-xl hover:shadow-md transition-shadow duration-200"
    >
      <div className="flex h-28 items-center justify-center text-2xl bg-gray-200 rounded-lg mb-4">
        {product.emoji}
      </div>
      <h2>{product.name}</h2>
      <p>{product.description}</p>
      <p>${product.price}</p>
      <button
        onClick={(e) => {
          e.preventDefault(); // Prevent navigation when clicking the button
          onAddToCart(product);
        }}
        className="w-full mt-4 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 cursor-pointer"
      >
        Add to Cart
      </button>
    </Link>
  );
}
