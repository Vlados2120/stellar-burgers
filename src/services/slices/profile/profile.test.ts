import { describe, expect, it, beforeEach } from '@jest/globals';
import profileSlice, { getUser, logout, update, initialState } from './profile';
import { login } from '../login/login';
import { register } from '../register/register';

describe('profileSlice reducer', () => {
  beforeEach(() => {
    if (!global.localStorage) {
      global.localStorage = {
        getItem: jest.fn(),
        setItem: jest.fn(),
        removeItem: jest.fn(),
        clear: jest.fn()
      } as any;
    }

    if (!global.document) {
      global.document = {} as any;
    }
  });

  const mockUser = { email: '', name: '' };
  const loginData = { email: '', password: '' };
  const registerData = { email: '', name: '', password: '' };
  const mockUserResponse = { success: true, user: mockUser };
  const mockUserData = {
    success: true,
    user: { email: 'test@example.com', name: 'Test User' },
    accessToken: 'access-token',
    refreshToken: 'refresh-token'
  };

  describe('getUser', () => {
    it('pending: устанавливает флаг загрузки', () => {
      const state = profileSlice.reducer(initialState, getUser.pending('', undefined));
      expect(state.isLoading).toBe(true);
    });

    it('fulfilled: сохраняет данные пользователя и снимает флаг загрузки', () => {
      const state = profileSlice.reducer(initialState, getUser.fulfilled(mockUserResponse, '', undefined));
      expect(state.user).toEqual(mockUser);
      expect(state.isLoading).toBe(false);
    });

    it('rejected: снимает флаг загрузки при ошибке', () => {
      const state = profileSlice.reducer(initialState, getUser.rejected(null, '', undefined, 'Ошибка загрузки'));
      expect(state.isLoading).toBe(false);
    });
  });

  describe('register', () => {
    it('pending: устанавливает флаг загрузки', () => {
      const state = profileSlice.reducer(initialState, register.pending('', registerData));
      expect(state.isLoading).toBe(true);
    });

    it('fulfilled: сохраняет пользователя и снимает флаг загрузки', () => {
      const state = profileSlice.reducer(initialState, register.fulfilled(mockUserData, '', registerData));
      expect(state.user).toEqual(mockUserData.user);
      expect(state.isLoading).toBe(false);
    });

    it('rejected: снимает флаг загрузки при ошибке', () => {
      const state = profileSlice.reducer(initialState, register.rejected(null, '', registerData, 'Ошибка загрузки'));
      expect(state.isLoading).toBe(false);
    });
  });

  describe('logout', () => {
    it('pending: устанавливает флаг загрузки', () => {
      const state = profileSlice.reducer(initialState, logout.pending('', undefined));
      expect(state.isLoading).toBe(true);
    });

    it('fulfilled: очищает пользователя и снимает флаг загрузки', () => {
      const stateWithUser = { isLoading: true, user: mockUser };
      const state = profileSlice.reducer(stateWithUser, logout.fulfilled(mockUserResponse, '', undefined));
      expect(state.user).toBeNull();
      expect(state.isLoading).toBe(false);
    });

    it('rejected: снимает флаг загрузки при ошибке', () => {
      const state = profileSlice.reducer(initialState, logout.rejected(null, '', undefined, 'Ошибка загрузки'));
      expect(state.isLoading).toBe(false);
    });
  });

  describe('login', () => {
    it('pending: устанавливает флаг загрузки', () => {
      const state = profileSlice.reducer(initialState, login.pending('', loginData));
      expect(state.isLoading).toBe(true);
    });

    it('fulfilled: сохраняет пользователя и снимает флаг загрузки', () => {
      const state = profileSlice.reducer(initialState, login.fulfilled(mockUserData, '', loginData));
      expect(state.user).toEqual(mockUserData.user);
      expect(state.isLoading).toBe(false);
    });

    it('rejected: снимает флаг загрузки при ошибке', () => {
      const state = profileSlice.reducer(initialState, login.rejected(null, '', loginData, 'Ошибка загрузки'));
      expect(state.isLoading).toBe(false);
    });
  });

  describe('update', () => {
    it('pending: устанавливает флаг загрузки', () => {
      const state = profileSlice.reducer(initialState, update.pending('', loginData));
      expect(state.isLoading).toBe(true);
    });

    it('fulfilled: обновляет данные пользователя и снимает флаг загрузки', () => {
      const state = profileSlice.reducer(initialState, update.fulfilled(mockUserData, '', loginData));
      expect(state.user).toEqual(mockUserData.user);
      expect(state.isLoading).toBe(false);
    });

    it('rejected: снимает флаг загрузки при ошибке', () => {
      const state = profileSlice.reducer(initialState, update.rejected(null, '', loginData, 'Ошибка загрузки'));
      expect(state.isLoading).toBe(false);
    });
  });
});
