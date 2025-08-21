import React, { FC, ReactNode } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useSelector } from '../../services/slices/store/store';
import {
  selectIsLoading,
  selectUser
} from '../../services/slices/profile/profile';
import { Preloader } from '@ui';

interface AuthorizedProps {
  children: ReactNode;
}

export const Authorized: FC<AuthorizedProps> = ({ children }) => {
  const user = useSelector(selectUser);
  const isLoading = useSelector(selectIsLoading);
  const location = useLocation();

  if (isLoading) return <Preloader />;

  if (!user) return <Navigate to='/login' state={{ from: location }} />;

  return <>{children}</>;
};
