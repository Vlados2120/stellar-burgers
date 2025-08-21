import { describe, expect, it } from '@jest/globals';
import registerSlice, { register, initialState } from './register';

describe('registerSlice reducer', () => {
  const registerData = { email: '', name: '', password: '' };

  describe('register', () => {
    it('pending: сбрасывает ошибку (isError = false)', () => {
      const state = registerSlice.reducer(
        initialState,
        register.pending('', registerData)
      );
      expect(state.isError).toBe(false);
    });

    it('rejected: устанавливает ошибку (isError = true)', () => {
      const state = registerSlice.reducer(
        initialState,
        register.rejected(null, '', registerData, 'Ошибка загрузки')
      );
      expect(state.isError).toBe(true);
    });
  });
});
