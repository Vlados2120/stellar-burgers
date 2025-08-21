import { INGREDIENT_BURGER } from './selectors';

describe('Страница конструктора бургера', () => {
  beforeEach(() => {
    cy.intercept('GET', '**/ingredients', { fixture: 'ingredients.json' });
    cy.intercept('GET', '**/auth/user', { fixture: 'user.json' });
    cy.intercept('POST', '**/orders', { fixture: 'order.json' });
    cy.setCookie('accessToken', 'test-access-token');
    cy.setCookie('refreshToken', 'test-refresh-token');
    cy.visit('http://localhost:4000/');
  });

  afterEach(() => {
    cy.clearCookies();
    cy.clearLocalStorage();
  });

  it('должна загрузить ингредиенты и показать булки и соусы', () => {
    // Проверяем, что ингредиентов нет до загрузки
    cy.getIngredients().should('not.exist');

    // Проверяем, что ингредиенты появились
    cy.getIngredients()
      .should('have.length.at.least', 1)
      .and('contain', 'Краторная булка N-200i')
      .and('contain', 'Соус Spicy-X');
  });

  it('добавляет ингредиент при клике по кнопке «Добавить»', () => {
    const topBun = '[data-cy="bun-top"]';
    const bottomBun = '[data-cy="bun-bottom"]';
    const ingredientItem = '[data-cy="ingredient-item"]';

    // Проверяем, что конструктор пустой
    cy.get(INGREDIENT_BURGER).should('not.exist');
    cy.get(topBun).should('not.exist');
    cy.get(bottomBun).should('not.exist');

    // Добавляем булку
    cy.contains('Краторная булка N-200i')
      .parents(ingredientItem)
      .find('button')
      .click();

    // Добавляем котлету
    cy.contains('Биокотлета из марсианской Магнолии')
      .parents(ingredientItem)
      .find('button')
      .click();

    // Проверяем содержимое конструктора
    cy.get(topBun).should('contain', 'Краторная булка N-200i (верх)');
    cy.get(INGREDIENT_BURGER).should('contain', 'Биокотлета из марсианской Магнолии');
    cy.get(bottomBun).should('contain', 'Краторная булка N-200i (низ)');
  });

  it('открывает модальное окно ингредиента', () => {
    // Проверяем, что модальное окно закрыто
    cy.getModal().should('not.exist');

    // Открываем модалку с булкой
    cy.openIngredientModalByName('Краторная булка N-200i');

    // Проверяем содержимое модального окна
    cy.getModal()
      .should('exist')
      .and('contain', 'Краторная булка N-200i');
  });

  it('закрывает модальное окно по крестику', () => {
    cy.getIngredients().as('ingredients');

    // Убеждаемся, что модалки нет
    cy.getModal().should('not.exist');

    // Открываем модалку
    cy.get('@ingredients').first().click();
    cy.getModal().should('exist');

    // Закрываем по крестику
    cy.closeModalByButton();
    cy.getModal().should('not.exist');
  });

  it('закрывает модальное окно по клику на оверлей', () => {
    cy.getIngredients().first().click();

    // Проверяем, что модалка открыта
    cy.getModal().should('exist');

    // Закрываем по оверлею
    cy.closeModalByOverlay();
    cy.getModal().should('not.exist');
  });

  it('собирает бургер и оформляет заказ', () => {
    // Проверяем, что конструктор пустой
    cy.contains('Выберите булки').should('exist');
    cy.contains('Выберите начинку').should('exist');

    // Добавляем ингредиенты
    cy.getIngredients().as('ingredients');
    cy.get('@ingredients').first().find('button').click();
    cy.get('@ingredients').last().find('button').click();

    // Оформляем заказ
    cy.contains('Оформить заказ').click();

    // Проверяем модалку с номером заказа
    cy.getModal()
      .should('exist')
      .and('contain', '1234');

    // Закрываем модалку
    cy.closeModalByButton();
    cy.getModal().should('not.exist');

    // Проверяем, что конструктор снова пуст
    cy.contains('Выберите булки').should('exist');
    cy.contains('Выберите начинку').should('exist');
  });
});
