'use client';
import { QuantityControl } from './QuantityControl';
import { Product, formatPrice } from './Pharmacy';

interface ProductCardProps {
  product: Product;
  quantity: number;
  onUpdateQuantity: (productId: number, delta: number) => void;
  onSetQuantity: (productId: number, value: string) => void;
}
export function ProductCard({
  product,
  quantity,
  onUpdateQuantity,
  onSetQuantity
}: ProductCardProps) {
  return (
    <div className='bg-white rounded-lg shadow-sm p-4 hover:shadow-md transition-shadow'>
      <div className='flex items-start justify-between gap-4'>
        <div className='flex-1'>
          <div className='flex items-center gap-2 mb-1'>
            <h3 className='font-semibold text-gray-900'>{product.name}</h3>
            {product.isPrescription && (
              <span className='bg-red-100 text-red-700 text-xs font-bold px-2 py-1 rounded'>
                Rx
              </span>
            )}
          </div>
          <p className='text-sm text-gray-600 mb-2'>{product.category}</p>
          <p className='text-lg font-bold text-buymed'>
            {formatPrice(product.price)}
          </p>
        </div>

        <QuantityControl
          quantity={quantity}
          onIncrement={() => onUpdateQuantity(product.id, 1)}
          onDecrement={() => onUpdateQuantity(product.id, -1)}
          onChangeQuantity={(value) => onSetQuantity(product.id, value)}
        />
      </div>
    </div>
  );
}
