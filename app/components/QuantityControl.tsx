'use client';
import { Plus, Minus } from 'lucide-react';

interface QuantityControlProps {
  quantity: number;
  onIncrement: () => void;
  onDecrement: () => void;
  onChangeQuantity: (value: string) => void;
}
export function QuantityControl({
  quantity,
  onIncrement,
  onDecrement,
  onChangeQuantity
}: QuantityControlProps) {
  return (
    <div className='flex items-center gap-2'>
      <button
        onClick={onDecrement}
        disabled={!quantity}
        className='p-1 rounded-lg border border-gray-300 hover:bg-gray-100 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer'
      >
        <Minus className='w-4 h-4' />
      </button>
      <input
        type='number'
        min='0'
        max='99'
        value={quantity}
        onChange={(e) => onChangeQuantity(e.target.value)}
        className='w-14 text-center border border-gray-300 rounded-lg py-1 focus:outline-none focus:ring-2 focus:ring-buymed'
      />
      <button
        onClick={onIncrement}
        disabled={quantity >= 99}
        className='p-1 rounded-lg border border-gray-300 hover:bg-gray-100 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer'
      >
        <Plus className='w-4 h-4' />
      </button>
    </div>
  );
}
