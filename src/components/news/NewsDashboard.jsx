import { useMemo, useState } from 'react';
import NewsCard from './NewsCard';
import NewsSearch from './NewsSearch';
import NewsDistributionChart from './NewsDistributionChart';
import ErrorMessage from '../common/ErrorMessage';
import RefreshButton from '../common/RefreshButton';

const NewsDashboard = ({ newsData }) => {
  const { news, loading, error, searchQuery, handleSearch, refresh, sortByDate, sortBySource } = newsData;
  const [selectedSource, setSelectedSource] = useState(null);

  const visibleNews = useMemo(() => {
    if (!selectedSource) return news;
    return news.filter(article => (article.source_id || 'Unknown') === selectedSource);
  }, [news, selectedSource]);

  const handleSort = (sortType) => {
    if (sortType === 'date-desc') {
      sortByDate('desc');
    } else if (sortType === 'date-asc') {
      sortByDate('asc');
    } else if (sortType === 'source') {
      sortBySource();
    }
  };

  const handleSourceFilter = (source) => {
    setSelectedSource(source);
  };

  const handleClearFilter = () => {
    setSelectedSource(null);
  };

  const skeletons = Array.from({ length: 6 }, (_, index) => index);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Latest News</h2>
        <RefreshButton onClick={refresh} loading={loading} />
      </div>

      {/* Error message */}
      {error && <ErrorMessage message={error} onRetry={refresh} />}

      {/* Search and Sort */}
      <NewsSearch
        searchQuery={searchQuery}
        onSearch={handleSearch}
        onSort={handleSort}
      />

      {/* News count and filter info */}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Showing <span className="font-bold">{visibleNews.length}</span> of <span className="font-bold">{news.length}</span> articles
            {selectedSource ? <span> from {selectedSource}</span> : null}
          </p>
        </div>
        {selectedSource && (
          <button
            onClick={handleClearFilter}
            className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors text-sm font-medium"
          >
            Clear Filter
          </button>
        )}
      </div>

      {/* News Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skeletons.map(item => (
            <div key={item} className="rounded-lg border border-gray-200 dark:border-gray-700 bg-white/80 dark:bg-gray-800/80 overflow-hidden animate-pulse">
              <div className="h-48 bg-gray-200 dark:bg-gray-700" />
              <div className="p-4 space-y-3">
                <div className="h-3 w-1/2 rounded bg-gray-200 dark:bg-gray-700" />
                <div className="h-5 w-full rounded bg-gray-200 dark:bg-gray-700" />
                <div className="h-5 w-5/6 rounded bg-gray-200 dark:bg-gray-700" />
                <div className="h-16 w-full rounded bg-gray-200 dark:bg-gray-700" />
                <div className="h-9 w-32 rounded bg-gray-200 dark:bg-gray-700" />
              </div>
            </div>
          ))}
        </div>
      ) : news.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 dark:bg-gray-800 rounded-lg">
          <p className="text-gray-600 dark:text-gray-400">No news articles found</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleNews.map((article, index) => (
            <NewsCard key={article.article_id || article.link || index} article={article} />
          ))}
        </div>
      )}

      {/* Distribution Chart */}
      {news.length > 0 && (
        <div>
          <NewsDistributionChart news={news} onSourceFilter={handleSourceFilter} />
        </div>
      )}
    </div>
  );
};

export default NewsDashboard;
