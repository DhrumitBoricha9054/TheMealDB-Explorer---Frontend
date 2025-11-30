import axios from 'axios';
import { API_BASE_URL } from '../constants/config';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.code === 'ECONNABORTED') {
      error.message = 'Request timeout. Please try again.';
    } else if (!error.response) {
      error.message = 'Network error. Please check your connection.';
    }
    return Promise.reject(error);
  }
);

export interface Meal {
  id: string;
  name: string;
  category: string;
  area: string;
  instructions: string;
  thumbnail: string;
  youtube?: string;
  tags?: string;
  source?: string;
  ingredients: Array<{
    name: string;
    measure: string;
  }>;
}

export interface Category {
  id: string;
  name: string;
  thumbnail: string;
  description?: string;
}

interface BackendMeal {
  idMeal?: string;
  strMeal?: string;
  strCategory?: string | null;
  strArea?: string | null;
  strInstructions?: string | null;
  strMealThumb?: string | null;
  strYoutube?: string | null;
  strTags?: string | null;
  strSource?: string | null;
  id?: string;
  name?: string;
  category?: string;
  area?: string;
  instructions?: string;
  thumbnail?: string;
  youtube?: string;
  tags?: string | null;
  source?: string;
  ingredients?: Array<{
    name?: string;
    ingredient?: string;
    measure: string;
  }>;
  [key: string]: unknown;
}

interface BackendCategory {
  idCategory: string;
  strCategory: string;
  strCategoryThumb: string;
  strCategoryDescription?: string;
}

interface BackendCategoriesResponse {
  categories: BackendCategory[];
  count: number;
}

interface BackendMealsResponse {
  meals: BackendMeal[];
  count: number;
}

interface BackendCategoryMealsResponse {
  meals: BackendMeal[];
  count: number;
  category: string;
}

export interface SearchResponse {
  meals: Meal[];
  count: number;
}

export interface CategoriesResponse {
  categories: Category[];
  count: number;
}

export interface CategoryMealsResponse {
  meals: Meal[];
  count: number;
  category: string;
}

export interface HealthResponse {
  status: string;
  service: string;
}

const transformCategory = (backendCategory: BackendCategory): Category => {
  return {
    id: backendCategory.idCategory,
    name: backendCategory.strCategory,
    thumbnail: backendCategory.strCategoryThumb,
    description: backendCategory.strCategoryDescription,
  };
};

const transformMeal = (backendMeal: BackendMeal): Meal => {
  const isTransformed = !backendMeal.idMeal && backendMeal.id;
  
  const ingredients: Array<{ name: string; measure: string }> = [];
  
  if (backendMeal.ingredients && backendMeal.ingredients.length > 0) {
    backendMeal.ingredients.forEach((ing) => {
      if (ing.ingredient || ing.name) {
        ingredients.push({
          name: ing.ingredient || ing.name || '',
          measure: ing.measure || '',
        });
      }
    });
  } else if (!isTransformed) {
    for (let i = 1; i <= 20; i++) {
      const ingredient = backendMeal[`strIngredient${i}`];
      const measure = backendMeal[`strMeasure${i}`];
      if (typeof ingredient === 'string' && ingredient.trim()) {
        ingredients.push({
          name: ingredient,
          measure: typeof measure === 'string' ? measure : '',
        });
      }
    }
  }

  if (isTransformed) {
    return {
      id: backendMeal.id || '',
      name: backendMeal.name || '',
      category: backendMeal.category || '',
      area: backendMeal.area || '',
      instructions: backendMeal.instructions || '',
      thumbnail: backendMeal.thumbnail || '',
      youtube: backendMeal.youtube || undefined,
      tags: backendMeal.tags || undefined,
      source: backendMeal.source || undefined,
      ingredients: ingredients,
    };
  }

  return {
    id: backendMeal.idMeal || '',
    name: backendMeal.strMeal || '',
    category: backendMeal.strCategory || '',
    area: backendMeal.strArea || '',
    instructions: backendMeal.strInstructions || '',
    thumbnail: backendMeal.strMealThumb || '',
    youtube: backendMeal.strYoutube || undefined,
    tags: backendMeal.strTags || undefined,
    source: backendMeal.strSource || undefined,
    ingredients: ingredients,
  };
};

export const mealAPI = {
  searchMeals: async (query: string): Promise<SearchResponse> => {
    const response = await apiClient.get<BackendMealsResponse>(`/api/meals/search?q=${encodeURIComponent(query)}`);
    return {
      meals: response.data.meals.map(transformMeal),
      count: response.data.count,
    };
  },

  getMealById: async (id: string): Promise<Meal> => {
    const response = await apiClient.get<BackendMeal>(`/api/meals/${id}`);
    return transformMeal(response.data);
  },

  getRandomMeal: async (): Promise<Meal> => {
    const response = await apiClient.get<BackendMeal>('/api/meals/random');
    return transformMeal(response.data);
  },

  getMealsByCategory: async (category: string): Promise<CategoryMealsResponse> => {
    const response = await apiClient.get<BackendCategoryMealsResponse>(`/api/meals/category/${encodeURIComponent(category)}`);
    return {
      meals: response.data.meals.map(transformMeal),
      count: response.data.count,
      category: response.data.category,
    };
  },

  getAllCategories: async (): Promise<CategoriesResponse> => {
    const response = await apiClient.get<BackendCategoriesResponse>('/api/categories');
    return {
      categories: response.data.categories.map(transformCategory),
      count: response.data.count,
    };
  },

  healthCheck: async (): Promise<HealthResponse> => {
    const response = await apiClient.get<HealthResponse>('/health');
    return response.data;
  },
};

export default apiClient;
