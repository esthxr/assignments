import { Link } from "react-router";
import type { CartItem } from "../types/types";
import { useState } from "react";

type Props = {
  items: CartItem[];
  onRemoveFromCart: (productId: string) => void;
  onQuantityChange: (productId: string, newQuantity: number) => void;
  onClear: () => void;
};

export default function Cart({
  items,
  onRemoveFromCart,
  onQuantityChange,
  onClear,
}: Props) {
  const [orderPlaced, setOrderPlaced] = useState<boolean>(false);

  const iconButtonClass =
    "h-9 w-9 rounded-md border px-2 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-slate-500";
  const actionButtonClass =
    "rounded-md bg-slate-900 px-3 py-2 text-sm font-medium text-white hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-slate-500";

  if (orderPlaced) {
    return (
      <section className="space-y-3 flex items-center justify-center flex-col">
        <h1 className="text-2xl fon<t-bold">Thanks for your order!</h1>
        <Link to="/" className="underline">
          Continue Shopping
        </Link>
      </section>
    );
  }

  if (items.length === 0) {
    return (
      <section className="space-y-4 flex items-center justify-center flex-col">
        <h1 className="text-2xl font-bold">Your Cart</h1>
        <p>Your cart is empty.</p>
        <Link to="/" className={actionButtonClass}>
          Continue Shopping
        </Link>
      </section>
    );
  }

  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-bold">Your cart</h1>
      <ul className="divide-y rounded-lg border">
        {items.map((item) => (
          <li
            key={item.product.id}
            className="flex flex-wrap items-center gap-3 p-3"
          >
            <span className="text-2xl">{item.product.emoji}</span>
            <span className="flex-1 font-medium">{item.product.name}</span>
            <div className="flex items-center gap-1">
              <button
                type="button"
                className={iconButtonClass}
                aria-label="Decrease quantity"
                onClick={() =>
                  onQuantityChange(item.product.id, item.quantity - 1)
                }
              >
                −
              </button>
              <span className="w-8 text-center">{item.quantity}</span>
              <button
                type="button"
                className={iconButtonClass}
                aria-label="Increase quantity"
                onClick={() =>
                  onQuantityChange(item.product.id, item.quantity + 1)
                }
              >
                +
              </button>
            </div>
            <span className="w-24 text-right font-semibold">
              {/* {money(item.product.price * item.quantity)} */}
            </span>
            <button
              type="button"
              className="rounded-md px-3 py-2 text-sm hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-slate-500"
              onClick={() => onRemoveFromCart(item.product.id)}
            >
              Remove
            </button>
          </li>
        ))}
      </ul>
      <div className="flex items-center justify-between">
        {/* <span className="text-lg font-semibold">Total {money(total)}</span> */}
        <button
          type="button"
          className={actionButtonClass}
          onClick={() => {
            onClear();
            setOrderPlaced(true);
          }}
        >
          Place order
        </button>
      </div>
    </section>
  );
}
