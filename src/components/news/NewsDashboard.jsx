import React, { useState } from 'react';
import NewsCard from './NewsCard';
import NewsSearch from './NewsSearch';
import NewsDistributionChart from './NewsDistributionChart';
import Loader from '../common/Loader';
import ErrorMessage from '../common/ErrorMessage';
import RefreshButton from '../common/RefreshButton';

const NewsDashboard = ({ newsData }) => {
  const { news, loading, error, searchQuery, handleSearch, refresh, sortByDate, sortBySource } = newsData;
  const [currentNews, setCurrentNews] = useState(news);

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
    const filtered = news.filter(article => article.source_id === source);
    setCurrentNews(filtered);
  };

  const handleClearFilter = () => {
    setCurrentNews(news);
  };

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
            Showing <span className="font-bold">{news.length}</span> articles
          </p>
        </div>
        {currentNews.length !== news.length && (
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
        <div className="flex items-center justify-center py-12">
          <Loader size="lg" />
        </div>
      ) : news.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 dark:bg-gray-800 rounded-lg">
          <p className="text-gray-600 dark:text-gray-400">No news articles found</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {currentNews.map((article, index) => (
            <NewsCard key={index} article={article} />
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
