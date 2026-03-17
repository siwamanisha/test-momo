import React, { useContext } from "react";
import { useLocation } from "react-router-dom";
import { CartContext } from "../context/CartProvider";

const ProductDetails = () => {
  const location = useLocation();
  const recipe = location.state;

  // ✅ Handle missing CartContext
  const cartContext = useContext(CartContext);
  const dispatch = cartContext?.dispatch;

  if (!recipe) {
    return <div className="text-center py-20 text-xl">No recipe found</div>;
  }

  const handleAddToCart = () => {
    if (!dispatch) return;
    dispatch({ type: "add-item", payload: { ...recipe } });
    alert("Added to cart successfully");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50 py-10 px-4 md:px-10">
      <div className="max-w-7xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden">
        {/* Image Section */}
        <div className="relative">
          <img
            src={recipe.image}
            alt={recipe.name}
            className="w-full h-64 md:h-96 lg:h-[400px] object-cover"
          />
          <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/70 to-transparent p-4 md:p-6">
            <h1 className="text-2xl md:text-4xl font-bold text-white">
              {recipe.name}
            </h1>
            <p className="text-sm md:text-base text-orange-200 mt-1">
              {recipe.cuisine} • {recipe.difficulty}
            </p>
          </div>
        </div>

        {/* Add to Cart Button */}
        <div className="flex justify-center mt-4 md:mt-6">
          <button
            onClick={handleAddToCart}
            className="bg-orange-500 px-4 py-2 md:px-6 md:py-3 rounded-xl text-white font-semibold shadow-lg hover:bg-orange-600 transition"
          >
            Add to Cart
          </button>
        </div>

        {/* Info Section */}
        <div className="p-6 md:p-8 space-y-8">
          {/* Stats */}
          <div className="flex flex-col md:flex-row md:justify-between gap-6">
            {/* Rating */}
            <div className="bg-orange-100 px-6 py-4 rounded-2xl shadow text-center md:text-left">
              <p className="text-sm text-gray-600">Rating</p>
              <p className="text-xl font-bold text-orange-600">
                ⭐ {recipe.rating ?? "N/A"} ({recipe.reviewCount ?? 0} reviews)
              </p>
            </div>

            {/* Prep/Cook/Calories/Servings */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 flex-1">
              <div className="bg-gray-100 p-3 sm:p-4 rounded-xl text-center shadow">
                <p className="text-sm text-gray-500">Prep Time</p>
                <p className="font-semibold">
                  {recipe.prepTimeMinutes ?? 0} min
                </p>
              </div>
              <div className="bg-gray-100 p-3 sm:p-4 rounded-xl text-center shadow">
                <p className="text-sm text-gray-500">Cook Time</p>
                <p className="font-semibold">
                  {recipe.cookTimeMinutes ?? 0} min
                </p>
              </div>
              <div className="bg-gray-100 p-3 sm:p-4 rounded-xl text-center shadow">
                <p className="text-sm text-gray-500">Calories</p>
                <p className="font-semibold">
                  {recipe.caloriesPerServing ?? 0} kcal
                </p>
              </div>
              <div className="bg-gray-100 p-3 sm:p-4 rounded-xl text-center shadow">
                <p className="text-sm text-gray-500">Servings</p>
                <p className="font-semibold">{recipe.servings ?? 1}</p>
              </div>
            </div>
          </div>

          {/* Ingredients */}
          {recipe.ingredients?.length > 0 && (
            <div>
              <h2 className="text-xl md:text-2xl font-bold mb-4 text-gray-800">
                Ingredients
              </h2>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {recipe.ingredients.map((item, index) => (
                  <li
                    key={index}
                    className="bg-green-50 p-3 rounded-xl shadow text-gray-700"
                  >
                    ✔ {item}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Instructions */}
          {recipe.instructions?.length > 0 && (
            <div>
              <h2 className="text-xl md:text-2xl font-bold mb-4 text-gray-800">
                Instructions
              </h2>
              <ol className="space-y-3 md:space-y-4">
                {recipe.instructions.map((step, index) => (
                  <li
                    key={index}
                    className="bg-blue-50 p-3 md:p-4 rounded-xl shadow"
                  >
                    <span className="font-bold text-blue-600 mr-1 md:mr-2">
                      Step {index + 1}:
                    </span>
                    {step}
                  </li>
                ))}
              </ol>
            </div>
          )}

          {/* Tags */}
          {recipe.tags?.length > 0 && (
            <div>
              <h2 className="text-lg md:text-xl font-semibold mb-3">Tags</h2>
              <div className="flex flex-wrap gap-2 md:gap-3">
                {recipe.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="bg-orange-200 text-orange-800 px-3 py-1 md:px-4 md:py-2 rounded-full text-sm md:text-base font-medium shadow"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
