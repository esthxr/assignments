import { Routes, Route } from "react-router";
import Shop from "./pages/Shop";
import Cart from "./pages/Cart";
import ProductDetail from "./pages/ProductDetail";
import type { CartItem, Product } from "./types/types";
import { useEffect, useState } from "react";
import { products } from "./data/products";
import NotFound from "./pages/NotFound";
import SiteHeader from "./components/SiteHeader";
import MrUseEffect from "./pages/MrUseEffect";

const CART_KEY = "mini-shop-cart";

function loadCard(): CartItem[] {
  console.log("Loading cart from localStorage");

  try {
    const data = localStorage.getItem(CART_KEY);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    console.error("Failed to load cart from localStorage", e);
    return [];
  }
}

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>(loadCard);

  const handleAddToCart = (newProduct: Product) => {
    console.log("Adding product to cart:", newProduct);

    const isProdcutInCart = cartItems.some(
      (cartItem) => cartItem.product.id === newProduct.id,
    );

    if (isProdcutInCart) {
      console.log("Product is already in cart");
      const updatedCartItems = cartItems.map((cartItem) => {
        if (cartItem.product.id === newProduct.id) {
          return {
            ...cartItem,
            quantity: cartItem.quantity + 1,
          };
        }
        return cartItem;
      });
      setCartItems(updatedCartItems);
    } else {
      const newCartItem: CartItem = {
        product: newProduct,
        quantity: 1,
      };
      const updatedCartItems = [...cartItems, newCartItem];
      setCartItems(updatedCartItems);
    }

    console.log("Success");
  };

  const handleRemoveFromCart = (productId: string) => {
    const updatedCartItems = cartItems.filter(
      (i) => i.product.id !== productId,
    );
    setCartItems(updatedCartItems);
    console.log("Success");
  };

  const handleQuantityChange = (productId: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      handleRemoveFromCart(productId);
      return;
    }

    const updatedCartItems = cartItems.map((cartItem) => {
      if (cartItem.product.id === productId) {
        return {
          ...cartItem,
          quantity: newQuantity,
        };
      }
      return cartItem;
    });
    setCartItems(updatedCartItems);
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(cartItems));
  }, [cartItems]);

  const totalCheckOutItemsCount = cartItems.reduce(
    (total, cartItem) => total + cartItem.quantity,
    0,
  );

  return (
    <div className="min-h-screen">
      <SiteHeader itemsCount={totalCheckOutItemsCount} />
      <main className="mx-auto max-w-5xl px-4 py-6">
        <Routes>
          <Route
            path="/"
            element={<Shop items={products} onAddToCart={handleAddToCart} />}
          />
          <Route
            path="/cart"
            element={
              <Cart
                items={cartItems}
                onRemoveFromCart={handleRemoveFromCart}
                onQuantityChange={handleQuantityChange}
                onClear={handleClearCart}
              />
            }
          />
          <Route path="/use-effect" element={<MrUseEffect />} />
          <Route
            path="products/:productId"
            element={<ProductDetail onAddToCart={handleAddToCart} />}
          />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  );
}
