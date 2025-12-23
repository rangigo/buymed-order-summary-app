'use client';
import {
  AlertCircle,
  CheckCircle,
  Loader2,
  ShoppingCart,
  X
} from 'lucide-react';
import { CartItemComponent } from './CartItemComponent';
import { CartItem, formatPrice } from './Pharmacy';

interface OrderSummaryProps {
  cartItems: CartItem[];
  grandTotal: number;
  isDesktop?: boolean;
  checkoutStatus: 'idle' | 'success' | 'error';
  orderId: string;
  isCheckingOut: boolean;
  onClose?: () => void;
  handleCheckout: () => void;
}
export function OrderSummary({
  cartItems,
  grandTotal,
  isDesktop = false,
  onClose,
  checkoutStatus,
  orderId,
  isCheckingOut,
  handleCheckout
}: OrderSummaryProps) {
  return (
    <div
      className={
        isDesktop
          ? 'bg-white rounded-lg shadow-sm p-6 sticky top-24'
          : 'bg-white rounded-t-2xl shadow-xl max-h-[80vh] flex flex-col w-full'
      }
      onClick={(e) => e.stopPropagation()}
    >
      <div
        className={`flex items-center justify-between ${
          isDesktop ? 'mb-4' : 'p-4 border-b border-b-gray-300'
        }`}
      >
        <h2 className='text-lg font-bold flex items-center gap-2'>
          <ShoppingCart className='w-5 h-5' />
          Order Summary
        </h2>
        {!isDesktop && onClose && (
          <button
            onClick={onClose}
            className='p-1 hover:bg-gray-100 rounded-lg cursor-pointer'
          >
            <X className='w-6 h-6' />
          </button>
        )}
      </div>

      {cartItems.length === 0 ? (
        <p className='text-gray-500 text-center py-8'>Your cart is empty</p>
      ) : (
        <>
          <div
            className={`space-y-3 mb-4 overflow-y-auto ${
              isDesktop ? 'max-h-96' : 'flex-1 p-4'
            }`}
          >
            {cartItems.map((item) => (
              <CartItemComponent key={item.id} item={item} />
            ))}
          </div>

          <div
            className={`border-t border-gray-300 pt-4 ${
              !isDesktop && 'p-4 bg-gray/50'
            }`}
          >
            <div className='flex justify-between items-center mb-4'>
              <span className='font-bold text-lg'>Total</span>
              <span className='font-bold text-xl text-buymed'>
                {formatPrice(grandTotal)}
              </span>
            </div>

            {checkoutStatus === 'success' && (
              <div className='mb-3 p-3 bg-green-50 border border-green-200 rounded-lg flex items-start gap-2'>
                <CheckCircle className='w-5 h-5 text-green-600 shrink-0 mt-0.5' />
                <div className='flex-1'>
                  <p className='text-sm font-semibold text-green-800'>
                    Order Placed Successfully!
                  </p>
                  <p className='text-xs text-green-700 mt-1'>
                    Order ID: {orderId}
                  </p>
                </div>
              </div>
            )}

            {checkoutStatus === 'error' && (
              <div className='mb-3 p-3 bg-red-50 border border-red-200 rounded-lg flex items-start gap-2'>
                <AlertCircle className='w-5 h-5 text-red-600 shrink-0 mt-0.5' />
                <div className='flex-1'>
                  <p className='text-sm font-semibold text-red-800'>
                    Checkout Failed
                  </p>
                  <p className='text-xs text-red-700 mt-1'>Please try again</p>
                </div>
              </div>
            )}
            <button
              className='w-full bg-buymed text-white py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity cursor-pointer disabled:hover:opacity-100 disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center gap-2'
              disabled={isCheckingOut || checkoutStatus === 'success'}
              onClick={handleCheckout}
            >
              {isCheckingOut ? (
                <>
                  <Loader2 className='w-5 h-5 animate-spin' />
                  Processing...
                </>
              ) : checkoutStatus === 'success' ? (
                <>
                  <CheckCircle className='w-5 h-5' />
                  Order Placed
                </>
              ) : (
                'Checkout'
              )}
            </button>
          </div>
        </>
      )}
    </div>
  );
}
