import { useEffect, useState } from 'react';
import { ArrowDownAZ, CalendarArrowDown, CalendarArrowUp, Search } from 'lucide-react';

const NewsSearch = ({ searchQuery, onSearch, onSort }) => {
  const [value, setValue] = useState(searchQuery);

  useEffect(() => {
    setValue(searchQuery);
  }, [searchQuery]);

  const handleSubmit = (event) => {
    event.preventDefault();
    onSearch(value);
  };

  return (
    <div className="space-y-4">
      {/* Search Bar */}
      <form className="relative" onSubmit={handleSubmit}>
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 dark:text-gray-500" />
        <input
          type="text"
          placeholder="Search news articles..."
          value={value}
          onChange={(e) => setValue(e.target.value)}
          className="w-full pl-10 pr-4 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
        />
      </form>

      {/* Sort Options */}
      <div className="flex gap-2 flex-wrap">
        <button
          onClick={() => onSort('date-desc')}
          className="inline-flex items-center gap-2 px-3 py-2 text-sm bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-lg transition-colors font-medium text-gray-700 dark:text-gray-300"
        >
          <CalendarArrowDown className="h-4 w-4" />
          Latest
        </button>
        <button
          onClick={() => onSort('date-asc')}
          className="inline-flex items-center gap-2 px-3 py-2 text-sm bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-lg transition-colors font-medium text-gray-700 dark:text-gray-300"
        >
          <CalendarArrowUp className="h-4 w-4" />
          Oldest
        </button>
        <button
          onClick={() => onSort('source')}
          className="inline-flex items-center gap-2 px-3 py-2 text-sm bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-lg transition-colors font-medium text-gray-700 dark:text-gray-300"
        >
          <ArrowDownAZ className="h-4 w-4" />
          By Source
        </button>
      </div>
    </div>
  );
};

export default NewsSearch;
