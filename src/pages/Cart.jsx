import React, { useContext } from "react";
import { CartContext } from "../context/CartProvider";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const cartContext = useContext(CartContext);

  // ✅ Safety check
  if (!cartContext) {
    return (
      <div className="text-center py-20 text-xl text-red-500">
        CartContext not found. Make sure CartProvider wraps your app.
      </div>
    );
  }

  const { state, dispatch } = cartContext;
  const navigate = useNavigate();

  const totalPrice = state.cart.reduce(
    (acc, item) => acc + (item.caloriesPerServing ?? 0) * (item.quantity ?? 1),
    0,
  );

  return (
    <div className="p-4 sm:p-6 max-w-7xl mx-auto">
      {state.cart.length > 0 ? (
        <div className="flex flex-col lg:flex-row gap-6 lg:gap-10">
          {/* LEFT SIDE - CART ITEMS */}
          <div className="flex-1 space-y-4">
            {state.cart.map((item) => (
              <div
                key={item.id}
                className="flex flex-col sm:flex-row justify-between items-start sm:items-center border p-4 rounded-xl shadow-sm bg-white"
              >
                {/* Product Info */}
                <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 items-start sm:items-center">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-24 h-24 sm:w-28 sm:h-28 object-cover rounded-lg"
                  />

                  <div className="flex-1">
                    <h2 className="text-base sm:text-lg font-semibold">
                      {item.name}
                    </h2>
                    <p className="text-gray-500 text-sm mt-1">
                      Price: Rs {item.caloriesPerServing ?? 0}
                    </p>

                    {/* Quantity Controls */}
                    <div className="flex items-center gap-3 mt-2">
                      <button
                        className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300"
                        onClick={() =>
                          dispatch({ type: "decrement", payload: item.id })
                        }
                      >
                        -
                      </button>
                      <span className="font-medium">{item.quantity ?? 1}</span>
                      <button
                        className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300"
                        onClick={() =>
                          dispatch({ type: "increment", payload: item.id })
                        }
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>

                {/* Remove Button */}
                <button
                  className="text-red-500 font-medium hover:text-red-700 mt-3 sm:mt-0"
                  onClick={() =>
                    dispatch({ type: "remove-item", payload: item.id })
                  }
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          {/* RIGHT SIDE - ORDER SUMMARY */}
          <div className="w-full lg:w-80 border p-4 sm:p-6 rounded-xl shadow-md bg-gray-50 flex-shrink-0">
            <h2 className="text-lg sm:text-xl font-bold mb-4">Order Summary</h2>

            <div className="flex justify-between mb-2">
              <span>Total Items:</span>
              <span>{state.cart.length}</span>
            </div>

            <div className="flex justify-between mb-4">
              <span>Total Price</span>
              <span className="font-semibold">{totalPrice}</span>
            </div>

            <button
              className="w-full bg-orange-600 text-white py-2 sm:py-3 rounded-lg text-sm sm:text-base transition hover:bg-orange-700"
              onClick={() => navigate("/payment", { state: totalPrice })}
            >
              Proceed to Checkout
            </button>
          </div>
        </div>
      ) : (
        <div className="text-center text-gray-600 text-lg mt-20">
          No Items in Cart
        </div>
      )}
    </div>
  );
};

export default Cart;
