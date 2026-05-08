import axios from 'axios';
import { NEWS_API_BASE, NEWS_ENDPOINT, NEWS_ARTICLES_COUNT } from '../utils/constants';
import { getLocalStorage, setLocalStorage } from '../utils/localStorage';

const NEWS_CACHE_KEY = 'news_data';
const CACHE_DURATION = 15; // 15 minutes

// Get latest news
export const getLatestNews = async (searchQuery = null) => {
  try {
    const apiKey = import.meta.env.VITE_NEWS_API_KEY;
    if (!apiKey) {
      throw new Error('Missing VITE_NEWS_API_KEY. Add it to .env.local to load news.');
    }

    // Check cache first
    const cachedNews = getLocalStorage(NEWS_CACHE_KEY);
    if (cachedNews && !searchQuery) {
      return cachedNews;
    }

    const params = {
      apikey: apiKey,
      language: 'en',
      country: 'us',
      limit: NEWS_ARTICLES_COUNT,
    };

    if (searchQuery) {
      params.q = searchQuery;
    }

    const response = await axios.get(`${NEWS_API_BASE}${NEWS_ENDPOINT}`, { params });

    if (response.data.results) {
      const news = response.data.results.slice(0, NEWS_ARTICLES_COUNT);
      
      // Cache the results
      if (!searchQuery) {
        setLocalStorage(NEWS_CACHE_KEY, news, CACHE_DURATION);
      }

      return news;
    }

    return [];
  } catch (error) {
    console.error('Error fetching news:', error);
    
    // Return cached news if available (even if expired during error)
    try {
      const cachedNews = localStorage.getItem(`iss_dashboard_${NEWS_CACHE_KEY}`);
      if (cachedNews) {
        return JSON.parse(cachedNews).value;
      }
    } catch {
      localStorage.removeItem(`iss_dashboard_${NEWS_CACHE_KEY}`);
    }

    throw error;
  }
};

// Search news
export const searchNews = async (query) => {
  return getLatestNews(query);
};

// Sort news by date
export const sortNewsByDate = (news, order = 'desc') => {
  return [...news].sort((a, b) => {
    const dateA = new Date(a.pubDate);
    const dateB = new Date(b.pubDate);
    return order === 'desc' ? dateB - dateA : dateA - dateB;
  });
};

// Sort news by source
export const sortNewsBySource = (news) => {
  return [...news].sort((a, b) => {
    const sourceA = a.source_id || 'Unknown';
    const sourceB = b.source_id || 'Unknown';
    return sourceA.localeCompare(sourceB);
  });
};

// Get news distribution by source
export const getNewsDistribution = (news) => {
  const distribution = {};
  
  news.forEach(article => {
    const source = article.source_id || 'Unknown';
    distribution[source] = (distribution[source] || 0) + 1;
  });

  return Object.entries(distribution).map(([source, count]) => ({
    name: source,
    value: count,
  }));
};
