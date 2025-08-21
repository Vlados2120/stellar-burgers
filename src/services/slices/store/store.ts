import { combineReducers, configureStore } from '@reduxjs/toolkit';
import ingredientsSlice from '../ingredients/ingredients';
import burgerConstructorSlice from '../burger-constructor/burger-constructor';
import orderSlice from '../order/order';
import profileSlice from '../profile/profile';
import feedSlice from '../feed/feed';

import {
  TypedUseSelectorHook,
  useDispatch as dispatchHook,
  useSelector as selectorHook
} from 'react-redux';
import loginSlice from '../login/login';
import registerSlice from '../register/register';

export const rootReducer = combineReducers({
  ingredients: ingredientsSlice.reducer,
  burgerConstructor: burgerConstructorSlice.reducer,
  orders: orderSlice.reducer,
  profile: profileSlice.reducer,
  feed: feedSlice.reducer,
  login: loginSlice.reducer,
  register: registerSlice.reducer
});

const store = configureStore({
  reducer: rootReducer,
  devTools: process.env.NODE_ENV !== 'production'
});

export type RootState = ReturnType<typeof rootReducer>;
export type AppDispatch = typeof store.dispatch;

export const useDispatch: () => AppDispatch = () => dispatchHook();
export const useSelector: TypedUseSelectorHook<RootState> = selectorHook;

export default store;
