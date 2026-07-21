import { useState } from 'react';

const SearchBar = ({ onSearch, loading, error }) => {
  const [query, setQuery] = useState('');
  const [isFocused, setIsFocused] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query.trim());
      setQuery('');
    }
  };

  return (
    <div className="mb-8">
      <form onSubmit={handleSubmit} className="max-w-2xl mx-auto">
        <div className="relative">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder="Search for a city... (e.g., London, New York, Tokyo)"
            className={`
              w-full px-5 py-4 pr-28 rounded-xl border-2
              focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent
              bg-white dark:bg-gray-800 text-gray-800 dark:text-white
              transition-all duration-200
              ${error && !loading ? 'border-red-500' : 'border-gray-200 dark:border-gray-700'}
              ${isFocused ? 'shadow-lg shadow-primary-500/10' : 'shadow-md'}
            `}
            disabled={loading}
          />
          <button
            type="submit"
            disabled={loading || !query.trim()}
            className={`
              absolute right-2 top-1/2 -translate-y-1/2 px-5 py-2 rounded-lg font-semibold
              transition-all duration-200
              ${loading || !query.trim()
                ? 'bg-gray-300 dark:bg-gray-600 cursor-not-allowed text-gray-500 dark:text-gray-400'
                : 'bg-primary-600 hover:bg-primary-700 text-white hover:shadow-lg hover:shadow-primary-500/30'
              }
            `}
          >
            {loading ? 'Searching...' : 'Search'}
          </button>
        </div>
        {error && !loading && (
          <p className="mt-3 text-sm text-red-500 flex items-center gap-2">
            <span>⚠️</span> {error}
          </p>
        )}
      </form>
      <p className="text-center text-xs text-gray-400 dark:text-gray-500 mt-4">
        Try typing a city name like "London" or "New York"
      </p>
    </div>
  );
};

export default SearchBar;