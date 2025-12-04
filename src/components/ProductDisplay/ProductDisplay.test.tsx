import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { ProductDisplay } from './ProductDisplay';

const product = { id: 'p1', name: 'Gadget', price: 29.99, description: 'Nice', inStock: true };

test('calls onAddToCart when button clicked', () => {
  const onAddToCart = vi.fn();
  render(<ProductDisplay product={product} onAddToCart={onAddToCart} showDescription showStockStatus />);
  fireEvent.click(screen.getByText('Add to Cart'));
  expect(onAddToCart).toHaveBeenCalledWith('p1');
});
