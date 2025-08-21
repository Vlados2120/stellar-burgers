import { FC, memo } from 'react';
import { useLocation } from 'react-router-dom';

import { BurgerIngredientUI } from '@ui';
import { TBurgerIngredientProps } from './type';
import { useDispatch } from '../../services/slices/store/store';
import {
  setBun,
  addIngredient
} from '../../services/slices/burger-constructor/burger-constructor';

export const BurgerIngredient: FC<TBurgerIngredientProps> = memo(
  ({ ingredient, count }) => {
    const dispatch = useDispatch();
    const location = useLocation();

    const handleAdd = () => {
      const action =
        ingredient.type === 'bun'
          ? setBun(ingredient)
          : addIngredient(ingredient);
      dispatch(action);
    };

    return (
      <BurgerIngredientUI
        ingredient={ingredient}
        count={count}
        locationState={{ background: location }}
        handleAdd={handleAdd}
        data-cy={`ingredient-${ingredient._id}`}
      />
    );
  }
);
