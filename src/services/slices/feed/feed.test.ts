import { expect, describe, it } from '@jest/globals';
import feedSlice, { fetchFeed, initialState } from './feed';

describe('feedSlice reducer', () => {
  const mockOrders = [
    {
      _id: '123',
      status: '',
      name: '',
      createdAt: '',
      updatedAt: '',
      number: 5,
      ingredients: []
    }
  ];

  describe('fetchFeed.pending', () => {
    it('устанавливает флаг загрузки и сбрасывает ошибку', () => {
      const state = feedSlice.reducer(initialState, fetchFeed.pending('', undefined));

      expect(state.isLoading).toBe(true);
      expect(state.error).toBeNull();
    });
  });

  describe('fetchFeed.fulfilled', () => {
    it('заполняет данные заказа и сбрасывает флаг загрузки', () => {
      const mockResponse = {
        success: true,
        orders: mockOrders,
        total: 10,
        totalToday: 2
      };

      const state = feedSlice.reducer(
        initialState,
        fetchFeed.fulfilled(mockResponse, '', undefined)
      );

      expect(state.isLoading).toBe(false);
      expect(state.orders).toEqual(mockResponse.orders);
      expect(state.total).toBe(mockResponse.total);
      expect(state.totalToday).toBe(mockResponse.totalToday);
      expect(state.error).toBeNull();
    });
  });

  describe('fetchFeed.rejected', () => {
    it('устанавливает сообщение об ошибке и сбрасывает флаг загрузки', () => {
      const state = feedSlice.reducer(
        initialState,
        fetchFeed.rejected(null, '', undefined, 'Ошибка загрузки')
      );

      expect(state.isLoading).toBe(false);
      expect(state.error).toBe('Ошибка загрузки ленты заказов');
    });
  });
});
