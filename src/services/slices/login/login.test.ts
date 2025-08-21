import { describe, expect, it } from '@jest/globals';
import loginSlice, { initialState, login } from './login';

const mockLoginRequest = {
  success: true,
  email: 'email',
  password: 'password'
};

describe('loginSlice reducer', () => {
  describe('login.pending', () => {
    it('сбрасывает флаг ошибки', () => {
      const state = loginSlice.reducer(
        initialState,
        login.pending('', mockLoginRequest)
      );
      expect(state.isError).toBe(false);
    });
  });

  describe('login.rejected', () => {
    it('устанавливает флаг ошибки', () => {
      const state = loginSlice.reducer(
        initialState,
        login.rejected(null, '', mockLoginRequest, undefined)
      );
      expect(state.isError).toBe(true);
    });
  });
});
