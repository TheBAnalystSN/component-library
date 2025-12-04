import React from 'react';
import { ProductDisplayProps } from '../../types';

export const ProductDisplay: React.FC<ProductDisplayProps> = ({
  product,
  showDescription = false,
  showStockStatus = false,
  onAddToCart,
  children
}) => {
  return (
    <div className="p-4 border rounded shadow-sm">
      <div className="flex gap-4">
        {product.imageUrl && <img src={product.imageUrl} alt={product.name} className="w-24 h-24 object-cover rounded" />}
        <div className="flex-1">
          <div className="font-semibold">{product.name}</div>
          <div className="font-medium">${product.price.toFixed(2)}</div>
          {showDescription && <div className="text-sm text-gray-600 mt-1">{product.description}</div>}
          {showStockStatus && (
            <div className="text-sm mt-2">
              {product.inStock ? <span>In Stock</span> : <span>Out of Stock</span>}
            </div>
          )}
        </div>
      </div>

      <div className="mt-3 flex items-center gap-2">
        <button
          onClick={() => onAddToCart && onAddToCart(product.id)}
          disabled={!product.inStock || !onAddToCart}
          className="px-3 py-1 rounded border"
        >
          Add to Cart
        </button>
        {children && <div className="ml-2">{children}</div>}
      </div>
    </div>
  );
};
export default ProductDisplay;
