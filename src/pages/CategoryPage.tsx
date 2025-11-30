import { useState, useEffect } from 'react';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import CategoryCard from '../components/CategoryCard';
import { mealAPI } from '../services/api';
import type { Category } from '../services/api';

const CategoryPage = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const fetchCategories = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await mealAPI.getAllCategories();
        setCategories(response.categories || []);
        setCount(response.count || 0);
      } catch (err: unknown) {
        const axiosError = err as { response?: { data?: { message?: string } } };
        setError(axiosError.response?.data?.message || 'Failed to load categories. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-4xl font-bold text-black mb-8">Browse Categories</h1>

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
                {count} {count === 1 ? 'category' : 'categories'} available
              </p>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {categories.map((category) => (
                <CategoryCard key={category.id} category={category} />
              ))}
            </div>
            {categories.length === 0 && !loading && (
              <div className="text-center py-16">
                <p className="text-gray-600 text-xl">
                  No categories available at the moment.
                </p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default CategoryPage;
