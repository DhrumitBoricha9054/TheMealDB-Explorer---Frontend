import { memo } from 'react';
import { Link } from 'react-router-dom';
import type { Category } from '../services/api';

interface CategoryCardProps {
  category: Category;
}

const CategoryCard = memo(({ category }: CategoryCardProps) => {
  return (
    <Link
      to={`/category/${encodeURIComponent(category.name)}`}
      className="block bg-white border border-black hover:shadow-lg transition-all overflow-hidden group"
    >
      <div className="relative overflow-hidden bg-gray-100">
        <img
          src={category.thumbnail || ''}
          alt={category.name}
          className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.src = 'https://via.placeholder.com/400x300/f5f5f5/000000?text=No+Image';
          }}
        />
      </div>
      <div className="p-5 border-t border-black">
        <h3 className="text-lg font-semibold text-black mb-2">
          {category.name}
        </h3>
        {category.description && (
          <p className="text-sm text-gray-600 line-clamp-2">
            {category.description}
          </p>
        )}
      </div>
    </Link>
  );
});

CategoryCard.displayName = 'CategoryCard';

export default CategoryCard;
