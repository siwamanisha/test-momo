import React, { createContext, useReducer } from "react";

const reducer = (state, action) => {
  console.log(action);
  switch (action.type) {
    case "add-item": {
      const isExist = state.cart.find((item) => item.id === action.payload.id);

      if (isExist) {
        const updatedCart = state.cart.map((item) =>
          item.id == action.payload.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );

        return { ...state, cart: updatedCart };
      }

      return {
        ...state,
        cart: [...state.cart, { ...action.payload, quantity: 1 }],
      };
    }
    case "increment": {
      return {
        ...state,
        cart: state.cart.map((item) =>
          item.id === action.payload
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        ),
      };
    }

    case "decrement": {
      return {
        ...state,
        cart: state.cart.map((item) =>
          item.id === action.payload
            ? {
                ...item,
                quantity: item.quantity > 1 ? item.quantity - 1 : 1, // prevents going below 1
              }
            : item,
        ),
      };
    }

    case "remove-item": {
      return {
        ...state,
        cart: state.cart.filter((item) => item.id !== action.payload),
      };
    }
    default:
      return state;
  }
};
export const CartContext = createContext();
const CartProvider = ({ children }) => {
  const initialState = {
    cart: [],
  };
  const [state, dispatch] = useReducer(reducer, initialState);
  return (
    <CartContext.Provider value={{ state, dispatch }}>
      {children}
    </CartContext.Provider>
  );
};

export default CartProvider;
