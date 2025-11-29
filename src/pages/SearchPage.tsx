import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import SearchBar from '../components/SearchBar';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import MealCard from '../components/MealCard';
import { mealAPI } from '../services/api';
import type { Meal } from '../services/api';

const SearchPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  
  const [meals, setMeals] = useState<Meal[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [count, setCount] = useState(0);

  const searchMeals = async (searchQuery: string) => {
    if (!searchQuery.trim()) {
      setMeals([]);
      setCount(0);
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const response = await mealAPI.searchMeals(searchQuery);
      setMeals(response.meals || []);
      setCount(response.count || 0);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to search meals. Please try again.');
      setMeals([]);
      setCount(0);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (query) {
      searchMeals(query);
    } else {
      setMeals([]);
      setCount(0);
    }
  }, [query]);

  const handleSearch = (searchQuery: string) => {
    setSearchParams({ q: searchQuery });
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-4xl font-bold text-black mb-8">Search Recipes</h1>

        <div className="mb-10">
          <SearchBar initialValue={query} onSearch={handleSearch} />
        </div>

        {loading && <LoadingSpinner />}

        {error && <ErrorMessage message={error} onRetry={() => query && searchMeals(query)} />}

        {!loading && !error && query && (
          <>
            {count > 0 ? (
              <>
                <p className="text-gray-600 mb-8 text-lg">
                  Found {count} {count === 1 ? 'recipe' : 'recipes'} for "{query}"
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {meals.map((meal) => (
                    <MealCard key={meal.id} meal={meal} />
                  ))}
                </div>
              </>
            ) : (
              <div className="text-center py-16 border-2 border-black bg-gray-50">
                <p className="text-black text-xl">
                  No recipes found for "{query}". Try a different search term.
                </p>
              </div>
            )}
          </>
        )}

        {!loading && !error && !query && (
          <div className="text-center py-16">
            <p className="text-gray-600 text-xl">
              Enter a search term to find delicious recipes!
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchPage;
