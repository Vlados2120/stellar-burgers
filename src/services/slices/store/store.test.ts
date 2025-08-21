import { rootReducer } from './store';
import { initialState as ingredientsInitialStateStore } from '../ingredients/ingredients';
import { initialState as burgerConstructorInitialStateStore } from '../burger-constructor/burger-constructor';
import { initialState as orderInitialStateStore } from '../order/order';
import { initialState as profileInitialStateStore } from '../profile/profile';
import { initialState as feedInitialStateStore } from '../feed/feed';
import { initialState as loginInitialStateStore } from '../login/login';
import { initialState as registerInitialStateStore } from '../register/register';

const expectedInitialState = {
  ingredients: ingredientsInitialStateStore,
  burgerConstructor: burgerConstructorInitialStateStore,
  orders: orderInitialStateStore,
  profile: profileInitialStateStore,
  feed: feedInitialStateStore,
  login: loginInitialStateStore,
  register: registerInitialStateStore
};

describe('Тесты для конфигурации', () => {
  it('возврат начальное состояние для неизвестного экшена', () => {
    const state = rootReducer(undefined, { type: 'UNKNOWN_ACTION' });

    expect(state).toEqual(expectedInitialState);
  });
});
