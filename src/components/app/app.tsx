import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { useDispatch } from '../../services/slices/store/store';

import {
  ConstructorPage,
  Feed,
  ForgotPassword,
  Login,
  NotFound404,
  Profile,
  ProfileOrders,
  Register,
  ResetPassword
} from '@pages';

import { AppHeader, IngredientDetails, Modal, OrderInfo } from '@components';

import { Authorized } from '../routes/Authorized';
import { Unauthorized } from '../routes/Unauthorized';
import { OrderDetailsModal } from '../modal/order-details-modal';
import { OrderDetails } from '../../pages/order-details/order-details';
import { IngredientDetailsPage } from '../../pages/ingredient-details-page.tsx/ingredients-details-page';

import { getUser } from '../../services/slices/profile/profile';
import { fetchIngredients } from '../../services/slices/ingredients/ingredients';

import '../../index.css';
import styles from './app.module.css';

const App = () => {
  const location = useLocation();
  const background = location.state?.background;
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getUser());
    dispatch(fetchIngredients());
  }, [dispatch]);

  return (
    <div className={styles.app}>
      <AppHeader />

      <Routes location={background || location}>
        <Route path='/' element={<ConstructorPage />} />
        <Route path='/feed' element={<Feed />} />

        <Route
          path='/login'
          element={
            <Unauthorized>
              <Login />
            </Unauthorized>
          }
        />
        <Route
          path='/register'
          element={
            <Unauthorized>
              <Register />
            </Unauthorized>
          }
        />
        <Route
          path='/forgot-password'
          element={
            <Unauthorized>
              <ForgotPassword />
            </Unauthorized>
          }
        />
        <Route
          path='/reset-password'
          element={
            <Unauthorized>
              <ResetPassword />
            </Unauthorized>
          }
        />

        <Route
          path='/profile'
          element={
            <Authorized>
              <Profile />
            </Authorized>
          }
        />
        <Route
          path='/profile/orders'
          element={
            <Authorized>
              <ProfileOrders />
            </Authorized>
          }
        />
        <Route
          path='/profile/orders/:number'
          element={
            <Authorized>
              <OrderInfo />
            </Authorized>
          }
        />

        <Route path='/ingredients/:id' element={<IngredientDetailsPage />} />
        <Route path='/feed/:number' element={<OrderInfo />} />

        <Route path='*' element={<NotFound404 />} />
      </Routes>

      {background && (
        <Routes>
          <Route
            path='/ingredients/:id'
            element={
              <Modal
                title='Детали ингредиента'
                onClose={() => window.history.back()}
              >
                <IngredientDetails />
              </Modal>
            }
          />
          <Route path='/feed/:number' element={<OrderDetailsModal />} />
          <Route
            path='/profile/orders/:number'
            element={
              <Authorized>
                <OrderDetailsModal />
              </Authorized>
            }
          />
        </Routes>
      )}
    </div>
  );
};

export default App;
