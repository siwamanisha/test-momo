import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Menu = () => {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const getRecipes = async () => {
    setLoading(true);
    try {
      const res = await axios.get("https://dummyjson.com/recipes?limit=10");
      setRecipes(res.data.recipes);

      setLoading(false);
    } catch (error) {
      console.log("failed to fetch recipes", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getRecipes();
  }, []);
  if (loading) {
    return <p> Loading....</p>;
  }

  return (
    <>
      <div className="py-16 px-6 bg-gray-50">
        <div className="text-center mb-12">
          <h3 className="text-3xl font-bold text-gray-900">
            Our <span className="text-orange-600 mx-2">Most Popular</span>{" "}
            Recipes
          </h3>
          <p className="text-gray-500 mt-2">
            Browse through varieties of recipes with fresh ingredients
          </p>
        </div>

        <div className="flex justify-center flex-wrap gap-8">
          {recipes.map((recipe) => (
            <div
              key={recipe.id}
              className="w-80 border p-6 rounded-2xl border-orange-200 bg-white shadow-md hover:shadow-xl cursor-pointer transition"
              onClick={() =>
                navigate(`/product-details/${recipe.id}`, { state: recipe })
              }
            >
              <img
                src={recipe.image}
                alt={recipe.name}
                className="w-full h-48 object-cover rounded-xl"
              />
              <h4 className="mt-4 font-semibold text-lg text-gray-900">
                {recipe.name}
              </h4>
              <p className="text-orange-600 font-bold mt-2">
                Rs {recipe.caloriesPerServing}
              </p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Menu;
