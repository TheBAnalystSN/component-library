import React from 'react';
import { render, screen } from '@testing-library/react';
import { UserProfileCard } from './UserProfileCard';

const user = { id: '1', name: 'Jane', email: 'jane@example.com', role: 'Dev' };

test('shows email and role when props true', () => {
  render(<UserProfileCard user={user} showEmail showRole />);
  expect(screen.getByText('jane@example.com')).toBeInTheDocument();
  expect(screen.getByText('Dev')).toBeInTheDocument();
});
