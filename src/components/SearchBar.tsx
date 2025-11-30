import { useState, useEffect, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';

interface SearchBarProps {
  initialValue?: string;
  onSearch?: (query: string) => void;
  placeholder?: string;
}

const SearchBar = ({ 
  initialValue = '', 
  onSearch, 
  placeholder = 'Search for recipes...'
}: SearchBarProps) => {
  const [query, setQuery] = useState(initialValue);
  const navigate = useNavigate();

  useEffect(() => {
    setQuery(initialValue);
  }, [initialValue]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (trimmed) {
      if (onSearch) {
        onSearch(trimmed);
      } else {
        navigate(`/search?q=${encodeURIComponent(trimmed)}`);
      }
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-2xl mx-auto">
      <div className="flex border-2 border-black">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={placeholder}
          className="flex-1 px-6 py-4 text-black bg-white focus:outline-none focus:ring-0"
          aria-label="Search recipes"
        />
        <button
          type="submit"
          className="px-8 py-4 bg-black text-white font-medium hover:bg-gray-900 transition-colors"
        >
          Search
        </button>
      </div>
    </form>
  );
};

export default SearchBar;
