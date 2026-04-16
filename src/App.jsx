import { useState, useEffect } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import MealDetails from "./MealDetalis";

export default function App() {
  const [meals, setMeals] = useState([]);
  const [search, setSearch] = useState("");
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [loading, setLoading] = useState(false);
  const [mealId, setMealId] = useState(null);

  useEffect(() => {
    fetchMeals("chicken");
    fetchCategories();
  }, []);

  const fetchMeals = async (query) => {
    try {
      setLoading(true);
      const response = await axios.get(
        `https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`
      );
      setMeals(response.data.meals || []);
    } catch (error) {
      console.log(error);
      setMeals([]);
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await axios.get(
        "https://www.themealdb.com/api/json/v1/1/categories.php"
      );
      setCategories(response.data.categories || []);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchByCategory = async (category) => {
    try {
      setLoading(true);

      if (!category) {
        await fetchMeals(search || "chicken");
        return;
      }

      const response = await axios.get(
        `https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`
      );

      setMeals(response.data.meals || []);
    } catch (error) {
      console.log(error);
      setMeals([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="container py-4">
        <h1 className="text-center my-4">Meals Explorer</h1>
        <p className="text-center mb-4" style={{ color: "#7a5b45" }}>
          Discover elegant dishes with a timeless classic touch
        </p>

        <div className="row g-3">
          <div className="col-md-6">
            <input
              type="text"
              className="form-control"
              placeholder="Search for meals..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setSelectedCategory("");
                fetchMeals(e.target.value);
              }}
            />
          </div>

          <div className="col-md-6">
            <select
              className="form-select"
              value={selectedCategory}
              onChange={(e) => {
                setSelectedCategory(e.target.value);
                fetchByCategory(e.target.value);
              }}
            >
              <option value="">All Categories</option>
              {categories.map((category) => (
                <option key={category.idCategory} value={category.strCategory}>
                  {category.strCategory}
                </option>
              ))}
            </select>
          </div>
        </div>

        {loading && <p className="text-center mt-4">Loading...</p>}

        <div className="row mt-5">
          {meals.map((meal) => (
            <div key={meal.idMeal} className="col-md-4 mb-4">
              <div
                className="card h-100"
                onClick={() => setMealId(meal.idMeal)}
                style={{ cursor: "pointer" }}
              >
                <img
                  src={meal.strMealThumb}
                  className="card-img-top"
                  alt={meal.strMeal}
                />

                <div className="card-body d-flex flex-column">
                  <h5 className="card-title">{meal.strMeal}</h5>
                  <p className="card-text">
                    {meal.strCategory || "Category meal"}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {mealId && (
        <MealDetails mealId={mealId} close={() => setMealId(null)} />
      )}
    </>
  );
}