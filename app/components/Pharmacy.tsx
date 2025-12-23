'use client';

import { useState, useMemo } from 'react';
import { Header } from './Header';
import { SearchBar } from './SearchBar';
import { CategoryFilter } from './CategoryFilter';
import { ProductCard } from './ProductCard';
import { OrderSummary } from './OrderSummary';

export interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  isPrescription: boolean;
}

export interface CartItem extends Product {
  quantity: number;
  subtotal: number;
}

interface Cart {
  [key: number]: number;
}

const PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'Paracetamol 500mg',
    price: 15000,
    category: 'Pain Relief',
    isPrescription: false
  },
  {
    id: 2,
    name: 'Amoxicillin 500mg',
    price: 45000,
    category: 'Antibiotic',
    isPrescription: true
  },
  {
    id: 3,
    name: 'Vitamin C 1000mg',
    price: 30000,
    category: 'Supplement',
    isPrescription: false
  },
  {
    id: 4,
    name: 'Cetirizine 10mg',
    price: 20000,
    category: 'Allergy',
    isPrescription: false
  }
];

const CATEGORIES = [
  'All',
  ...Array.from(new Set(PRODUCTS.map((p) => p.category)))
];

export const formatPrice = (price: number): string => {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND'
  }).format(price);
};

// Main Pharmacy Component
export default function Pharmacy() {
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [cart, setCart] = useState<Cart>({});
  const [showCart, setShowCart] = useState<boolean>(false);
  const [isCheckingOut, setIsCheckingOut] = useState<boolean>(false);
  const [checkoutStatus, setCheckoutStatus] = useState<
    'idle' | 'success' | 'error'
  >('idle');
  const [orderId, setOrderId] = useState<string>('');

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      const matchesSearch = product.name
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
      const matchesCategory =
        selectedCategory === 'All' || product.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, selectedCategory]);

  const updateQuantity = (productId: number, amount: number) => {
    setCart((prev) => {
      const currentQty = prev[productId] || 0;
      const newQty = Math.max(0, Math.min(99, currentQty + amount));

      if (newQty === 0) {
        const { [productId]: _, ...rest } = prev;
        return rest;
      }

      return { ...prev, [productId]: newQty };
    });
  };

  const setQuantity = (productId: number, amount: string) => {
    const qty = Math.max(0, Math.min(99, parseInt(amount) || 0));
    setCart((prev) => {
      if (qty === 0) {
        const { [productId]: _, ...rest } = prev;
        return rest;
      }
      return { ...prev, [productId]: qty };
    });
  };

  const cartItems = useMemo((): CartItem[] => {
    return Object.entries(cart)
      .map(([id, qty]) => {
        const product = PRODUCTS.find((p) => p.id === parseInt(id));
        if (!product) return null;
        return { ...product, quantity: qty, subtotal: product.price * qty };
      })
      .filter((item): item is CartItem => item !== null && item.quantity > 0);
  }, [cart]);

  const totalItems = useMemo(() => {
    return cartItems.reduce((sum, item) => sum + item.quantity, 0);
  }, [cartItems]);

  const grandTotal = useMemo(() => {
    return cartItems.reduce((sum, item) => sum + item.subtotal, 0);
  }, [cartItems]);

  const handleCheckout = async () => {
    setIsCheckingOut(true);
    setCheckoutStatus('idle');

    try {
      // Simulate network delay and random success/failure
      const delay = Math.random() * 2000 + 1000;
      await new Promise((resolve) => setTimeout(resolve, delay));

      const isSuccess = Math.random() > 0.7;

      if (isSuccess) {
        const mockOrderId = `ORD-${Date.now()}`;
        setOrderId(mockOrderId);
        setCheckoutStatus('success');

        // Clear cart after a delay
        setTimeout(() => {
          setCart({});
          setCheckoutStatus('idle');
          setShowCart(false);
        }, 3000);
      } else {
        throw new Error('Payment processing failed');
      }
    } catch (error) {
      setCheckoutStatus('error');
      // Clear error message after a delay
      setTimeout(() => {
        setCheckoutStatus('idle');
      }, 4000);
    } finally {
      setIsCheckingOut(false);
    }
  };

  return (
    <div className='min-h-screen bg-gray-50'>
      <Header totalItems={totalItems} onCartClick={() => setShowCart(true)} />

      <div className='max-w-7xl mx-auto px-4 py-6'>
        <div className='grid grid-cols-1 xl:grid-cols-3 gap-6'>
          {/* Product List Section */}
          <div className='xl:col-span-2'>
            {/* Search and Filter */}
            <div className='bg-white rounded-lg shadow-sm p-4 mb-4 space-y-4'>
              <SearchBar value={searchTerm} onChange={setSearchTerm} />
              <CategoryFilter
                categories={CATEGORIES}
                selectedCategory={selectedCategory}
                onSelectCategory={setSelectedCategory}
              />
            </div>

            {/* Product Grid */}
            <div className='space-y-3'>
              {filteredProducts.length === 0 ? (
                <div className='bg-white rounded-lg shadow-sm p-8 text-center'>
                  <p className='text-gray-500'>
                    No products found matching your criteria.
                  </p>
                </div>
              ) : (
                filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    quantity={cart[product.id] || 0}
                    onUpdateQuantity={updateQuantity}
                    onSetQuantity={setQuantity}
                  />
                ))
              )}
            </div>
          </div>

          {/* Cart Summary - Desktop */}
          <div className='hidden xl:block'>
            <OrderSummary
              cartItems={cartItems}
              grandTotal={grandTotal}
              isDesktop={true}
              isCheckingOut={isCheckingOut}
              checkoutStatus={checkoutStatus}
              orderId={orderId}
              onClose={() => setShowCart(false)}
              handleCheckout={handleCheckout}
            />
          </div>
        </div>
      </div>

      {/* Cart Summary - Mobile Overlay */}
      {showCart && (
        <div
          className='xl:hidden fixed inset-0 bg-black/50 z-50 flex items-end'
          onClick={() => setShowCart(false)}
        >
          <OrderSummary
            cartItems={cartItems}
            grandTotal={grandTotal}
            isDesktop={false}
            onClose={() => setShowCart(false)}
            isCheckingOut={isCheckingOut}
            checkoutStatus={checkoutStatus}
            orderId={orderId}
            handleCheckout={handleCheckout}
          />
        </div>
      )}
    </div>
  );
}
