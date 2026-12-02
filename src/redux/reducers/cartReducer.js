import {
  ADD_TO_CART,
  REMOVE_FROM_CART,
  INCREASE_QUANTITY,
  DECREASE_QUANTITY,
  CLEAR_CART
} from '../actions/cartActions';

const initialState = {
  items: []
};

function cartReducer(state = initialState, action) {
  switch (action.type) {
    case ADD_TO_CART: {
      const incoming = action.payload;
      const existingIndex = state.items.findIndex(
        (item) => item.id === incoming.id && item.color === incoming.color
      );

      if (existingIndex >= 0) {
        const updated = state.items.map((item, index) =>
          index === existingIndex
            ? { ...item, quantity: item.quantity + (incoming.quantity || 1) }
            : item
        );
        return { ...state, items: updated };
      }

      return {
        ...state,
        items: [
          ...state.items,
          {
            ...incoming,
            quantity: incoming.quantity || 1
          }
        ]
      };
    }

    case REMOVE_FROM_CART:
      return {
        ...state,
        items: state.items.filter(
          (item) => !(item.id === action.payload.id && item.color === action.payload.color)
        )
      };

    case INCREASE_QUANTITY:
      return {
        ...state,
        items: state.items.map((item) =>
          item.id === action.payload.id && item.color === action.payload.color
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      };

    case DECREASE_QUANTITY:
      return {
        ...state,
        items: state.items
          .map((item) =>
            item.id === action.payload.id && item.color === action.payload.color
              ? { ...item, quantity: item.quantity - 1 }
              : item
          )
          .filter((item) => item.quantity > 0)
      };

    case CLEAR_CART:
      return { ...state, items: [] };

    default:
      return state;
  }
}

export default cartReducer;
