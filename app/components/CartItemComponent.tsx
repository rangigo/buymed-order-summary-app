'use client';
import { CartItem, formatPrice } from './Pharmacy';

interface CartItemComponentProps {
  item: CartItem;
}
export function CartItemComponent({ item }: CartItemComponentProps) {
  return (
    <div className='flex justify-between items-start gap-2 pb-3 border-b border-b-gray-300'>
      <div className='flex-1'>
        <p className='font-medium text-sm'>{item.name}</p>
        <p className='text-xs text-gray-600'>Qty: {item.quantity}</p>
      </div>
      <p className='font-semibold text-sm'>{formatPrice(item.subtotal)}</p>
    </div>
  );
}
