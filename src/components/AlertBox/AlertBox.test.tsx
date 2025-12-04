import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { AlertBox } from './AlertBox';

describe('AlertBox', () => {
  it('renders the message and triggers onClose', () => {
    const onClose = vi.fn();
    render(<AlertBox type="success" message="Done" onClose={onClose} />);
    expect(screen.getByText('Done')).toBeInTheDocument();
    fireEvent.click(screen.getByLabelText('close alert'));
    expect(onClose).toHaveBeenCalled();
  });
});
