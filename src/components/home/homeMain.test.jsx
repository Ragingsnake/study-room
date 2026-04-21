import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { HomeMain } from './homeMain';
import { useUserStore } from '../dblibs/userStore';

jest.mock('../dblibs/userStore', () => ({
  useUserStore: jest.fn(),
}));

describe('HomeMain', () => {
  beforeEach(() => {
    useUserStore.mockReturnValue({
      currentUser: {
        id: 'uid-1',
        username: 'Quang',
      },
    });
  });

  test('renders personalized welcome text', () => {
    render(<HomeMain />);

    expect(screen.getByText(/WELCOME BACK, Quang!/i)).toBeInTheDocument();
  });

  test('opens create room popup when button is clicked', () => {
    render(<HomeMain />);

    fireEvent.click(screen.getByRole('button', { name: /Create Your Room/i }));

    expect(screen.getByPlaceholderText('Enter Room Name')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Enter Room Password')).toBeInTheDocument();
  });
});
