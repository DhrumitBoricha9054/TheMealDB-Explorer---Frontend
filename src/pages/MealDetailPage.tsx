import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import { mealAPI } from '../services/api';
import type { Meal } from '../services/api';
import { getYouTubeEmbedUrl } from '../utils/helpers';

const MealDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [meal, setMeal] = useState<Meal | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) {
      navigate('/');
      return;
    }

    const fetchMeal = async () => {
      setLoading(true);
      setError(null);
      try {
        const mealData = await mealAPI.getMealById(id);
        setMeal(mealData);
      } catch (err: unknown) {
        const axiosError = err as { response?: { status?: number; data?: { message?: string } } };
        if (axiosError.response?.status === 404) {
          setError('Meal not found.');
        } else {
          setError(axiosError.response?.data?.message || 'Failed to load meal details. Please try again.');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchMeal();
  }, [id, navigate]);

  if (loading) {
    return (
      <div className="min-h-screen bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <LoadingSpinner />
        </div>
      </div>
    );
  }

  if (error || !meal) {
    return (
      <div className="min-h-screen bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <ErrorMessage
            message={error || 'Meal not found'}
            onRetry={() => id && window.location.reload()}
          />
          <button
            onClick={() => navigate(-1)}
            className="mt-6 px-6 py-3 bg-black text-white hover:bg-gray-900 transition-colors"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  const youtubeUrl = meal.youtube ? getYouTubeEmbedUrl(meal.youtube) : null;

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <button
          onClick={() => navigate(-1)}
          className="mb-8 text-black hover:underline flex items-center gap-2 font-medium"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back
        </button>

        <div className="bg-white border-2 border-black">
          <div className="md:flex">
            <div className="md:w-1/2 bg-gray-100 min-h-[400px] md:min-h-[600px]">
              <img
                src={meal.thumbnail || ''}
                alt={meal.name}
                className="w-full h-full object-cover"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = 'https://via.placeholder.com/800x600/f5f5f5/000000?text=No+Image';
                }}
              />
            </div>

            <div className="md:w-1/2 p-8 md:p-12">
              <h1 className="text-4xl md:text-5xl font-bold text-black mb-6">
                {meal.name}
              </h1>

              <div className="flex flex-wrap gap-3 mb-8">
                <span className="px-4 py-2 bg-black text-white text-sm font-medium">
                  {meal.category}
                </span>
                {meal.area && (
                  <span className="px-4 py-2 border-2 border-black text-black text-sm font-medium">
                    {meal.area}
                  </span>
                )}
              </div>

              {meal.ingredients && meal.ingredients.length > 0 && (
                <div className="mb-8">
                  <h2 className="text-2xl font-bold text-black mb-4">Ingredients</h2>
                  <ul className="space-y-3">
                    {meal.ingredients.map((ingredient, index) => (
                      <li key={index} className="flex items-start gap-3 text-black">
                        <span className="mt-1">•</span>
                        <span>
                          <strong>{ingredient.measure}</strong> {ingredient.name}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {meal.tags && (
                <div className="mb-6">
                  <p className="text-sm text-gray-600">
                    <strong>Tags:</strong> {meal.tags}
                  </p>
                </div>
              )}
            </div>
          </div>

          {meal.instructions && (
            <div className="p-8 md:p-12 border-t-2 border-black">
              <h2 className="text-3xl font-bold text-black mb-6">Instructions</h2>
              <div className="prose max-w-none">
                <p className="text-black whitespace-pre-line leading-relaxed text-lg">
                  {meal.instructions}
                </p>
              </div>
            </div>
          )}

          {youtubeUrl && (
            <div className="p-8 md:p-12 border-t-2 border-black bg-gray-50">
              <h2 className="text-3xl font-bold text-black mb-6">Video Tutorial</h2>
              <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
                <iframe
                  src={youtubeUrl}
                  title={`${meal.name} - Video Tutorial`}
                  className="absolute top-0 left-0 w-full h-full border-2 border-black"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MealDetailPage;
