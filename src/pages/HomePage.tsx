import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import SearchBar from '../components/SearchBar';
import ErrorMessage from '../components/ErrorMessage';
import MealCard from '../components/MealCard';
import { mealAPI } from '../services/api';
import type { Meal } from '../services/api';

const HomePage = () => {
  const [randomMeal, setRandomMeal] = useState<Meal | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleRandomMeal = async () => {
    setLoading(true);
    setError(null);
    try {
      const meal = await mealAPI.getRandomMeal();
      navigate(`/meal/${meal.id}`);
    } catch {
      setError('Failed to fetch random meal. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let isMounted = true;
    const fetchRandom = async () => {
      try {
        const meal = await mealAPI.getRandomMeal();
        if (isMounted) {
          setRandomMeal(meal);
        }
      } catch {
        // Silently fail for featured meal
      }
    };
    fetchRandom();
    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold text-black mb-6 tracking-tight">
            TheMealDB Explorer
          </h1>
          <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto">
            Discover delicious recipes from around the world
          </p>
          
          <div className="mb-12">
            <SearchBar />
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => navigate('/categories')}
              className="px-8 py-4 bg-white border-2 border-black text-black font-medium hover:bg-black hover:text-white transition-all"
            >
              Browse Categories
            </button>
            <button
              onClick={handleRandomMeal}
              disabled={loading}
              className="px-8 py-4 bg-black text-white font-medium hover:bg-gray-900 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Loading...' : "I'm Feeling Hungry 🍽️"}
            </button>
          </div>
        </div>

        {error && (
          <div className="mb-8">
            <ErrorMessage message={error} onRetry={handleRandomMeal} />
          </div>
        )}

        {randomMeal && (
          <div className="mt-20">
            <h2 className="text-3xl font-bold text-black mb-8 text-center">
              Featured Recipe
            </h2>
            <div className="max-w-md mx-auto">
              <MealCard meal={randomMeal} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default HomePage;
