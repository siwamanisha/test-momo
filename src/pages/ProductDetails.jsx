import React, { useContext } from "react";
import { useLocation } from "react-router-dom";
import { CartContext } from "../context/CartProvider";

const ProductDetails = () => {
  const location = useLocation();
  const recipe = location.state;
  const { state, dispatch } = useContext(CartContext);
  console.log(state);

  if (!recipe) {
    return <div className="text-center py-20 text-xl"> No recipe found</div>;
  }
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50 py-10 px-5">
      <div className="max-w-7xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden">
        {/* 🔥 Image Section */}
        <div className="relative">
          <img
            src={recipe.image}
            alt={recipe.name}
            className="w-full h-[400px] object-cover"
          />
          <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/70 to-transparent p-6">
            <h1 className="text-4xl font-bold text-white">{recipe.name}</h1>
            <p className="text-orange-200 mt-2">
              {recipe.cuisine} • {recipe.difficulty}
            </p>
          </div>
        </div>

        <button
          onClick={() =>
            dispatch({
              type: "add-item",
              payload: { ...recipe },
            })
          }
          className="bg-orange-500 px-2 py-2 rounded-xl text-white font-semibold shadow-lg mb-5 mt-4"
        >
          Add to Cart
        </button>

        <div className="p-8 space-y-8">
          <div className="flex flex-wrap justify-between gap-6">
            {/* Rating */}
            <div className="bg-orange-100 px-6 py-4 rounded-2xl shadow">
              <p className="text-sm text-gray-600">Rating</p>
              <p className="text-xl font-bold text-orange-600">
                ⭐ {recipe.rating} ({recipe.reviewCount} reviews)
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 flex-1">
              <div className="bg-gray-100 p-4 rounded-xl text-center shadow">
                <p className="text-sm text-gray-500">Prep Time</p>
                <p className="font-semibold">{recipe.prepTimeMinutes} min</p>
              </div>

              <div className="bg-gray-100 p-4 rounded-xl text-center shadow">
                <p className="text-sm text-gray-500">Cook Time</p>
                <p className="font-semibold">{recipe.cookTimeMinutes} min</p>
              </div>

              <div className="bg-gray-100 p-4 rounded-xl text-center shadow">
                <p className="text-sm text-gray-500">Calories</p>
                <p className="font-semibold">
                  {recipe.caloriesPerServing} kcal
                </p>
              </div>

              <div className="bg-gray-100 p-4 rounded-xl text-center shadow">
                <p className="text-sm text-gray-500">Servings</p>
                <p className="font-semibold">{recipe.servings}</p>
              </div>
            </div>
          </div>

          {/*  Ingredients */}
          <div>
            <h2 className="text-2xl font-bold mb-4 text-gray-800">
              Ingredients
            </h2>
            <ul className="grid md:grid-cols-2 gap-3">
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

          {/*  Instructions */}
          <div>
            <h2 className="text-2xl font-bold mb-4 text-gray-800">
              Instructions
            </h2>
            <ol className="space-y-4">
              {recipe.instructions.map((step, index) => (
                <li key={index} className="bg-blue-50 p-4 rounded-xl shadow">
                  <span className="font-bold text-blue-600 mr-2">
                    Step {index + 1}:
                  </span>
                  {step}
                </li>
              ))}
            </ol>
          </div>

          {/*  Tags */}
          <div>
            <h2 className="text-xl font-semibold mb-3">Tags</h2>
            <div className="flex flex-wrap gap-3">
              {recipe.tags.map((tag, index) => (
                <span
                  key={index}
                  className="bg-orange-200 text-orange-800 px-4 py-2 rounded-full text-sm font-medium shadow"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default ProductDetails;
