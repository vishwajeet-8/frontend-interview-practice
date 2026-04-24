import React, { useReducer } from "react";

const items = [
  {
    id: 1,
    name: "Product 1",
  },
  {
    id: 2,
    name: "Product 2",
  },
  {
    id: 3,
    name: "Product 3",
  },
];

const initialState = {
  cart: [],
};
const cartReducer = (state, action) => {
  switch (action.type) {
    case "ADD":
      return {
        ...state,
        cart: [...state.cart, action.payload],
      };
    case "REMOVE":
      return {
        ...state,
        cart: state.cart.filter((item) => item.id !== action.payload.id),
      };
    case "CLEAR":
      return {
        ...state,
        cart: [],
      };
    default:
      return state;
  }
};
function Cart() {
  const [state, dispatch] = useReducer(cartReducer, initialState);
  return (
    <>
      <div>
        {items.map((item) => (
          <div key={item.id}>
            <button
              style={{ margin: 2 }}
              onClick={() => dispatch({ type: "ADD", payload: item })}
            >
              ADD {item.name}
            </button>
            <button
              style={{ margin: 2 }}
              onClick={() => dispatch({ type: "REMOVE", payload: item })}
            >
              REMOVE {item.name}
            </button>
          </div>
        ))}
        <button onClick={() => dispatch({ type: "CLEAR" })}>Clear Cart</button>
      </div>
      <div>
        {state.cart.map((item) => (
          <button key={item.id}>{item.name}</button>
        ))}
      </div>
    </>
  );
}

export default Cart;
