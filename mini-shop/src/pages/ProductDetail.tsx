import { Link, useParams } from "react-router";
import { products } from "../data/products";
import type { Product } from "../types/types";

type ProductDetailProps = {
  onAddToCart: (product: Product) => void;
};

function ProductDetail({ onAddToCart }: ProductDetailProps) {
  const { productId } = useParams();

  const product = products.find((p) => p.id === productId);

  if (!product) {
    return (
      <section className="space-y-3">
        <h1 className="text-2xl font-bold">Product not found</h1>
        <Link to="/" className="underline">
          ← Back to shop
        </Link>
      </section>
    );
  }

  return (
    <section className="space-y-4">
      <Link to="/" className="text-sm underline">
        ← Back to shop
      </Link>
      <div className="flex h-48 items-center justify-center rounded-lg bg-slate-100 text-7xl">
        {product.emoji}
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <h1 className="text-2xl font-bold">{product.name}</h1>
        <span className="rounded-full bg-slate-100 px-2 py-1 text-xs font-medium">
          {product.category}
        </span>
      </div>
      <p className="max-w-2xl text-slate-600">{product.description}</p>
      {/* <p className="text-xl font-semibold">{money(product.price)}</p> */}
      <button
        type="button"
        className="rounded-md bg-slate-900 px-4 py-2 font-medium text-white hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-slate-500"
        onClick={() => onAddToCart(product)}
      >
        Add to cart
      </button>
    </section>
  );
}

export default ProductDetail;
