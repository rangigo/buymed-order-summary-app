'use client';
import { ShoppingCart } from 'lucide-react';

interface HeaderProps {
  totalItems: number;
  onCartClick: () => void;
}
export function Header({ totalItems, onCartClick }: HeaderProps) {
  return (
    <header className='bg-white shadow-sm sticky top-0 z-40'>
      <div className='max-w-7xl mx-auto px-4 py-4 flex items-center justify-between'>
        <h1 className='text-xl font-bold text-buymed'>buymed</h1>
        <button
          onClick={onCartClick}
          className='xl:hidden relative p-2 hover:bg-gray-100 rounded-lg cursor-pointer'
        >
          <ShoppingCart className='w-8 h-8 text-gray-700' />
          {totalItems > 0 && (
            <span className='absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center'>
              {totalItems > 99 ? '99+' : totalItems}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}
