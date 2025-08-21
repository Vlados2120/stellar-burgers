import { describe, expect, it } from '@jest/globals';
import orderSlice, {
  clearPlacedOrderData,
  fetchOrderByNumber,
  fetchOrders,
  initialState,
  placeOrder
} from './order';

const mockOrder = {
  _id: '1',
  status: 'done',
  name: 'Order 1',
  createdAt: '2024-01-01',
  updatedAt: '2024-01-01',
  number: 123,
  ingredients: []
};

const mockOrders = [mockOrder];

describe('orderSlice reducer', () => {
  describe('clearPlacedOrderData', () => {
    it('очищает placedOrderData, но не изменяет список orders', () => {
      const stateWithOrder = {
        orders: mockOrders,
        orderData: null,
        placedOrderData: mockOrder,
        orderRequest: false
      };

      const state = orderSlice.reducer(stateWithOrder, clearPlacedOrderData());

      expect(state.placedOrderData).toBeNull();
      expect(state.orders).toEqual(mockOrders);
    });
  });

  describe('fetchOrders', () => {
    it('pending: устанавливает флаг загрузки', () => {
      const state = orderSlice.reducer(
        initialState,
        fetchOrders.pending('', undefined)
      );
      expect(state.orderRequest).toBe(true);
    });

    it('fulfilled: загружает список заказов и снимает флаг загрузки', () => {
      const state = orderSlice.reducer(
        initialState,
        fetchOrders.fulfilled(mockOrders, '', undefined)
      );
      expect(state.orders).toEqual(mockOrders);
      expect(state.orderRequest).toBe(false);
    });

    it('rejected: снимает флаг загрузки при ошибке', () => {
      const state = orderSlice.reducer(
        initialState,
        fetchOrders.rejected(null, '', undefined, 'Ошибка загрузки')
      );
      expect(state.orderRequest).toBe(false);
    });
  });

  describe('fetchOrderByNumber', () => {
    it('pending: устанавливает флаг загрузки', () => {
      const state = orderSlice.reducer(
        initialState,
        fetchOrderByNumber.pending('', 1)
      );
      expect(state.orderRequest).toBe(true);
    });

    it('fulfilled: загружает данные конкретного заказа', () => {
      const state = orderSlice.reducer(
        initialState,
        fetchOrderByNumber.fulfilled(mockOrder, '', 1)
      );
      expect(state.orderData).toEqual(mockOrder);
      expect(state.orderRequest).toBe(false);
    });

    it('rejected: снимает флаг загрузки при ошибке', () => {
      const state = orderSlice.reducer(
        initialState,
        fetchOrderByNumber.rejected(null, '', 1, 'Ошибка загрузки')
      );
      expect(state.orderRequest).toBe(false);
    });
  });

  describe('placeOrder', () => {
    it('pending: устанавливает флаг загрузки', () => {
      const state = orderSlice.reducer(
        initialState,
        placeOrder.pending('', [])
      );
      expect(state.orderRequest).toBe(true);
    });

    it('fulfilled: сохраняет данные успешно оформленного заказа', () => {
      const state = orderSlice.reducer(
        initialState,
        placeOrder.fulfilled(mockOrder, '', [])
      );
      expect(state.placedOrderData).toEqual(mockOrder);
      expect(state.orderRequest).toBe(false);
    });

    it('rejected: снимает флаг загрузки при ошибке', () => {
      const state = orderSlice.reducer(
        initialState,
        placeOrder.rejected(null, '', [], 'Ошибка загрузки')
      );
      expect(state.orderRequest).toBe(false);
    });
  });
});
