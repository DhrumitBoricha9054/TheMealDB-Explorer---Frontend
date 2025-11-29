import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import MealCard from '../components/MealCard';
import { mealAPI } from '../services/api';
import type { Meal } from '../services/api';

const CategoryDetailPage = () => {
  const { categoryName } = useParams<{ categoryName: string }>();
  const navigate = useNavigate();
  const decodedName = categoryName ? decodeURIComponent(categoryName) : '';

  const [meals, setMeals] = useState<Meal[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!decodedName) {
      navigate('/categories');
      return;
    }

    const fetchMeals = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await mealAPI.getMealsByCategory(decodedName);
        setMeals(response.meals || []);
        setCount(response.count || 0);
      } catch (err: any) {
        setError(err.response?.data?.message || 'Failed to load meals. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchMeals();
  }, [decodedName, navigate]);

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <button
          onClick={() => navigate('/categories')}
          className="mb-8 text-black hover:underline flex items-center gap-2 font-medium"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Categories
        </button>

        <h1 className="text-4xl font-bold text-black mb-8">{decodedName} Recipes</h1>

        {loading && <LoadingSpinner />}

        {error && (
          <ErrorMessage
            message={error}
            onRetry={() => window.location.reload()}
          />
        )}

        {!loading && !error && (
          <>
            {count > 0 && (
              <p className="text-gray-600 mb-8 text-lg">
                {count} {count === 1 ? 'recipe' : 'recipes'} in this category
              </p>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {meals.map((meal) => (
                <MealCard key={meal.id} meal={meal} />
              ))}
            </div>
            {meals.length === 0 && !loading && (
              <div className="text-center py-16">
                <p className="text-gray-600 text-xl">
                  No recipes found in this category.
                </p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default CategoryDetailPage;
