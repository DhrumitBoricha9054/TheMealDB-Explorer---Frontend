import { useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import SearchBar from '../components/SearchBar';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import MealCard from '../components/MealCard';
import { useMealSearch } from '../hooks/useMeals';

const SearchPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const { meals, loading, error, count, search } = useMealSearch();

  useEffect(() => {
    if (query) {
      search(query);
    } else {
      search('');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query]);

  const handleSearch = (searchQuery: string) => {
    setSearchParams({ q: searchQuery });
  };

  const mealCards = useMemo(
    () => meals.map((meal) => <MealCard key={meal.id} meal={meal} />),
    [meals]
  );

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-4xl font-bold text-black mb-8">Search Recipes</h1>

        <div className="mb-10">
          <SearchBar initialValue={query} onSearch={handleSearch} />
        </div>

        {loading && <LoadingSpinner />}

        {error && <ErrorMessage message={error} onRetry={() => query && search(query)} />}

        {!loading && !error && query && (
          <>
            {count > 0 ? (
              <>
                <p className="text-gray-600 mb-8 text-lg">
                  Found {count} {count === 1 ? 'recipe' : 'recipes'} for "{query}"
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {mealCards}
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
