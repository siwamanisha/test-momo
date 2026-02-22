import React, { useContext } from "react";
import { CartContext } from "../context/CartProvider";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const { state, dispatch } = useContext(CartContext);
  const navigate = useNavigate();

  const totalPrice = state.cart.reduce(
    (acc, item) => acc + item.caloriesPerServing * item.quantity,
    0,
  );

  const totalItems = state.cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {state.cart.length > 0 ? (
        <div className="flex flex-col lg:flex-row gap-10">
          {/* LEFT SIDE - CART ITEMS */}
          <div className="flex-1 space-y-6">
            {state.cart.map((item) => (
              <div
                key={item.id}
                className="flex justify-between items-center border p-4 rounded-xl shadow-sm bg-white"
              >
                {/* Product Info */}
                <div className="flex gap-6 items-center">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-28 h-28 object-cover rounded-lg"
                  />

                  <div>
                    <h2 className="text-lg font-semibold">{item.name}</h2>

                    <p className="text-gray-500 text-sm">
                      Price:Rs {item.caloriesPerServing}
                    </p>

                    {/* Quantity Controls */}
                    <div className="flex items-center gap-4 mt-3">
                      <button
                        className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300"
                        onClick={() =>
                          dispatch({
                            type: "decrement",
                            payload: item.id,
                          })
                        }
                      >
                        -
                      </button>

                      <span className="font-medium">{item.quantity}</span>

                      <button
                        className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300"
                        onClick={() =>
                          dispatch({
                            type: "increment",
                            payload: item.id,
                          })
                        }
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>

                {/* Remove Button */}
                <button
                  className="text-red-500 font-medium hover:text-red-700"
                  onClick={() =>
                    dispatch({
                      type: "remove-item",
                      payload: item.id,
                    })
                  }
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          {/* RIGHT SIDE - ORDER SUMMARY */}
          <div className="w-full lg:w-80 border p-6 rounded-xl shadow-md bg-gray-50 h-fit">
            <h2 className="text-xl font-bold mb-4">Order Summary</h2>

            <div className="flex justify-between mb-2">
              <span>Total Items :</span>
              <span>{state.cart.length}</span>
            </div>

            <div className="flex justify-between mb-4">
              <span>Total Price</span>
              <span className="font-semibold">{totalPrice}</span>
            </div>

            <button
              className="w-full bg-orange-600 text-white py-2 rounded-lg transition"
              onClick={() => {
                navigate("/payment", { state: totalPrice });
              }}
            >
              Proceed to Checkout
            </button>
          </div>
        </div>
      ) : (
        <div className="text-center text-gray-600 text-lg">
          No Items in Cart
        </div>
      )}
    </div>
  );
};

export default Cart;
