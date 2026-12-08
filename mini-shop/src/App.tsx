import { Routes, Route } from 'react-router';
import Shop from './pages/Shop';
import Cart from './pages/Cart';
import ProductDetails from './pages/ProductDetails';
import type { CartItem } from './types/types';
import { useState } from 'react';
import { products } from './data/products';
import NotFound from './pages/NotFound';
import SiteHeader from './components/SiteHeader';

const CART_KEY = 'mini-shop-cart';

function loadCard(): CartItem[] {
  try {
    const data = localStorage.getItem(CART_KEY);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    console.error('Failed to load cart from localStorage', e);
    return [];
  }
}

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>(loadCard);

  return (
    <div className="min-h-screen">
      <SiteHeader cartItemCount={cartItems.length} />
      <main className="mx-auto max-w-5xl px-4 py-6">
        <Routes>
          <Route path="/" element={<Shop items={products} />} />
          <Route path="/cart" element={<Cart items={cartItems}/>} />
          <Route path="/products/:productid" element={<ProductDetail />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  )
}