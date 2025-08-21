import React, { FC, ReactNode } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useSelector } from '../../services/slices/store/store';
import {
  selectIsLoading,
  selectUser
} from '../../services/slices/profile/profile';
import { Preloader } from '@ui';

interface UnauthorizedProps {
  children: ReactNode;
}

export const Unauthorized: FC<UnauthorizedProps> = ({ children }) => {
  const user = useSelector(selectUser);
  const isLoading = useSelector(selectIsLoading);
  const location = useLocation();

  if (isLoading) return <Preloader />;

  if (user) {
    const from = location.state?.from;
    return from ? (
      <Navigate replace to={from} />
    ) : (
      <Navigate replace to='/profile' />
    );
  }

  return <>{children}</>;
};
