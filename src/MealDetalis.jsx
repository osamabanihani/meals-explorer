import { useEffect, useMemo, useState } from "react";
import axios from "axios";

const MealDetails = ({ mealId, close }) => {
  const [meal, setMeal] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);

  useEffect(() => {
    const fetchOne = async () => {
      try {
        setLoading(true);
        const response = await axios.get(
          `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${mealId}`
        );
        setMeal(response.data.meals?.[0] || null);
      } catch (error) {
        console.log(error);
        setMeal(null);
      } finally {
        setLoading(false);
      }
    };

    if (mealId) fetchOne();
  }, [mealId]);

  const ingredients = useMemo(() => {
    if (!meal) return [];

    const items = [];
    for (let i = 1; i <= 20; i++) {
      const ingredient = meal[`strIngredient${i}`]?.trim();
      const measure = meal[`strMeasure${i}`]?.trim();

      if (ingredient) {
        items.push({
          ingredient,
          measure: measure || "",
        });
      }
    }
    return items;
  }, [meal]);

  if (!mealId) return null;

  return (
    <div
      className="modal show fade d-block"
      tabIndex="-1"
      style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
      onClick={close}
    >
      <div
        className="modal-dialog modal-xl modal-dialog-centered modal-dialog-scrollable"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-content">
          <div className="modal-header">
            <div>
              <h5 className="modal-title mb-1">
                {meal?.strMeal || "Meal Details"}
              </h5>
              {!loading && meal && (
                <div className="d-flex gap-2 flex-wrap mt-2">
                  <span
                    className="badge rounded-pill"
                    style={{
                      background: "rgba(255,255,255,0.18)",
                      color: "#fff",
                      padding: "8px 12px",
                    }}
                  >
                    {meal.strCategory}
                  </span>
                  <span
                    className="badge rounded-pill"
                    style={{
                      background: "rgba(255,255,255,0.18)",
                      color: "#fff",
                      padding: "8px 12px",
                    }}
                  >
                    {meal.strArea}
                  </span>
                </div>
              )}
            </div>

            <button
              type="button"
              className="btn-close"
              onClick={close}
            ></button>
          </div>

          <div className="modal-body">
            {loading ? (
              <p className="mb-0">Loading...</p>
            ) : meal ? (
              <div className="row g-4">
                <div className="col-lg-5">
                  <img
                    src={meal.strMealThumb}
                    alt={meal.strMeal}
                    className="img-fluid rounded w-100"
                    style={{ maxHeight: "420px", objectFit: "cover" }}
                  />
                </div>

                <div className="col-lg-7">
                  <h4
                    style={{
                      color: "#5b3f2f",
                      fontWeight: "700",
                      marginBottom: "18px",
                    }}
                  >
                    About this dish
                  </h4>

                  <p>
                    <strong>Instructions:</strong>
                  </p>
                  <p>{meal.strInstructions}</p>

                  {ingredients.length > 0 && (
                    <>
                      <h5
                        style={{
                          color: "#6b4b35",
                          fontWeight: "700",
                          marginTop: "24px",
                          marginBottom: "14px",
                        }}
                      >
                        Ingredients
                      </h5>

                      <div className="row g-2">
                        {ingredients.map((item, index) => (
                          <div key={index} className="col-md-6">
                            <div
                              style={{
                                background: "#f8efe3",
                                border: "1px solid rgba(166, 124, 82, 0.14)",
                                borderRadius: "14px",
                                padding: "10px 12px",
                              }}
                            >
                              <strong>{item.ingredient}</strong>
                              {item.measure ? ` — ${item.measure}` : ""}
                            </div>
                          </div>
                        ))}
                      </div>
                    </>
                  )}

                  {meal.strYoutube && (
                    <div className="mt-4">
                      <a
                        href={meal.strYoutube}
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-danger"
                      >
                        Watch Recipe on YouTube
                      </a>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <p className="mb-0">No details found.</p>
            )}
          </div>

          <div className="modal-footer">
            <button className="btn btn-secondary" onClick={close}>
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MealDetails;