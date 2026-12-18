import type { Product } from "../types/types";
import ProductCart from "../components/ProductCart";

type Props = {
  items: Product[];
  onAddToCart: (product: Product) => void;
};

function Shop({ items, onAddToCart }: Props) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
      {items.map((product) => (
        <ProductCart
          key={product.id}
          product={product}
          onAddToCart={onAddToCart}
        />
      ))}
    </div>
  );
}

export default Shop;
