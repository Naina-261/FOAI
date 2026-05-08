import { useState, useEffect, useCallback } from 'react';
import { getLatestNews, searchNews as searchNewsService } from '../services/newsApi';
import toast from 'react-hot-toast';

export const useNewsData = () => {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  const fetchNews = useCallback(async (query = null) => {
    try {
      setError(null);
      setLoading(true);
      
      let newsData;
      if (query) {
        newsData = await searchNewsService(query);
      } else {
        newsData = await getLatestNews();
      }
      
      setNews(newsData || []);
      if (query) {
        toast.success(`Found ${newsData?.length || 0} articles`);
      }
      setLoading(false);
    } catch (err) {
      console.error('Error fetching news:', err);
      setError(err.message);
      toast.error('Unable to load news');
      setLoading(false);
    }
  }, []);

  // Fetch news on component mount
  useEffect(() => {
    fetchNews();
  }, [fetchNews]);

  const handleSearch = useCallback((query) => {
    setSearchQuery(query);
    if (query.trim()) {
      fetchNews(query);
    } else {
      fetchNews();
    }
  }, [fetchNews]);

  const sortByDate = useCallback((order = 'desc') => {
    const sorted = [...news].sort((a, b) => {
      const dateA = new Date(a.pubDate);
      const dateB = new Date(b.pubDate);
      return order === 'desc' ? dateB - dateA : dateA - dateB;
    });
    setNews(sorted);
  }, [news]);

  const sortBySource = useCallback(() => {
    const sorted = [...news].sort((a, b) => {
      const sourceA = a.source_id || 'Unknown';
      const sourceB = b.source_id || 'Unknown';
      return sourceA.localeCompare(sourceB);
    });
    setNews(sorted);
  }, [news]);

  const filterBySource = useCallback((source) => {
    if (!source) {
      fetchNews();
      return;
    }
    // This would require fetching new data, so just filter existing
    const filtered = news.filter(article => article.source_id === source);
    setNews(filtered);
  }, [news, fetchNews]);

  return {
    news,
    loading,
    error,
    searchQuery,
    handleSearch,
    refresh: fetchNews,
    sortByDate,
    sortBySource,
    filterBySource,
  };
};
