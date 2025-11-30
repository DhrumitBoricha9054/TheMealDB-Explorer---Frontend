import { useState, useCallback } from 'react';
import { mealAPI } from '../services/api';
import type { Meal, SearchResponse, CategoryMealsResponse } from '../services/api';

export const useMealSearch = () => {
  const [meals, setMeals] = useState<Meal[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [count, setCount] = useState(0);

  const search = useCallback(async (query: string) => {
    if (!query.trim()) {
      setMeals([]);
      setCount(0);
      setError(null);
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const response: SearchResponse = await mealAPI.searchMeals(query);
      setMeals(response.meals || []);
      setCount(response.count || 0);
    } catch (error: unknown) {
      const axiosError = error as { response?: { data?: { message?: string } } };
      setError(axiosError.response?.data?.message || 'Failed to search meals. Please try again.');
      setMeals([]);
      setCount(0);
    } finally {
      setLoading(false);
    }
  }, []);

  return { meals, loading, error, count, search };
};

export const useCategoryMeals = () => {
  const [meals, setMeals] = useState<Meal[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [count, setCount] = useState(0);

  const fetchMeals = useCallback(async (category: string) => {
    setLoading(true);
    setError(null);
    try {
      const response: CategoryMealsResponse = await mealAPI.getMealsByCategory(category);
      setMeals(response.meals || []);
      setCount(response.count || 0);
    } catch (error: unknown) {
      const axiosError = error as { response?: { data?: { message?: string } } };
      setError(axiosError.response?.data?.message || 'Failed to load meals. Please try again.');
      setMeals([]);
      setCount(0);
    } finally {
      setLoading(false);
    }
  }, []);

  return { meals, loading, error, count, fetchMeals };
};

