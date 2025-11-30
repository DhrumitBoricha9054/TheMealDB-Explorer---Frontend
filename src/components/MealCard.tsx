import { memo } from 'react';
import { Link } from 'react-router-dom';
import type { Meal } from '../services/api';

interface MealCardProps {
  meal: Meal;
}

const MealCard = memo(({ meal }: MealCardProps) => {
  return (
    <Link
      to={`/meal/${meal.id}`}
      className="block bg-white border border-black hover:shadow-lg transition-all overflow-hidden group"
    >
      <div className="relative overflow-hidden bg-gray-100">
        <img
          src={meal.thumbnail || ''}
          alt={meal.name}
          className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.src = 'https://via.placeholder.com/400x300/f5f5f5/000000?text=No+Image';
          }}
        />
      </div>
      <div className="p-5 border-t border-black">
        <h3 className="text-lg font-semibold text-black mb-2 line-clamp-2">
          {meal.name}
        </h3>
        <p className="text-sm text-gray-600 uppercase tracking-wide">
          {meal.category}
        </p>
      </div>
    </Link>
  );
});

MealCard.displayName = 'MealCard';

export default MealCard;
