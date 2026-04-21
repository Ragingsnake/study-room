import React from 'react';
import { render, screen } from '@testing-library/react';
import { PrivRoutes } from './privRoutes';
import { useUserStore } from '../components/dblibs/userStore';

jest.mock('../components/dblibs/userStore', () => ({
  useUserStore: jest.fn(),
}));

jest.mock('firebase/auth', () => ({
  onAuthStateChanged: jest.fn(() => jest.fn()),
}));

jest.mock('../components/dblibs/firebase-config', () => ({
  auth: { currentUser: null },
}));

jest.mock('react-router-dom', () => ({
  Navigate: ({ to }) => <div data-testid="redirect-target">{to}</div>,
}));

describe('PrivRoutes', () => {
  const fetchUserInfo = jest.fn();
  const resetUserInfo = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('renders loading state while user data is being fetched', () => {
    useUserStore.mockReturnValue({
      currentUser: null,
      isLoading: true,
      fetchUserInfo,
      resetUserInfo,
    });

    render(<PrivRoutes targetComponent={<div>Protected Content</div>} />);

    expect(screen.getByText('Checking session...')).toBeInTheDocument();
  });

  test('renders target component when user is authenticated', () => {
    useUserStore.mockReturnValue({
      currentUser: { id: 'uid-1', username: 'Quang' },
      isLoading: false,
      fetchUserInfo,
      resetUserInfo,
    });

    render(<PrivRoutes targetComponent={<div>Protected Content</div>} />);

    expect(screen.getByText('Protected Content')).toBeInTheDocument();
  });

  test('redirects to login when user is not authenticated', () => {
    useUserStore.mockReturnValue({
      currentUser: null,
      isLoading: false,
      fetchUserInfo,
      resetUserInfo,
    });

    render(<PrivRoutes targetComponent={<div>Protected Content</div>} />);

    expect(screen.getByTestId('redirect-target')).toHaveTextContent('/login');
  });
});
