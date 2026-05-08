import axios from 'axios';
import { NEWS_ARTICLES_COUNT } from '../utils/constants';
import { getLocalStorage, setLocalStorage } from '../utils/localStorage';

const BBC_RSS_URL = 'https://feeds.bbci.co.uk/news/rss.xml';
const PROXY_URL = 'https://api.allorigins.win/raw?url=';
const NEWS_CACHE_KEY = 'news_data';
const CACHE_DURATION = 15;
const PLACEHOLDER_IMAGE =
  'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450"%3E%3Crect width="800" height="450" fill="%23e5e7eb"/%3E%3Ctext x="50%25" y="50%25" dominant-baseline="middle" text-anchor="middle" fill="%236b7280" font-family="Arial" font-size="36"%3EBBC News%3C/text%3E%3C/svg%3E';

const FALLBACK_NEWS = [
  {
    title: 'BBC News feed temporarily unavailable',
    description: 'Live news could not be loaded. This fallback keeps the dashboard available while the feed recovers.',
    image_url: PLACEHOLDER_IMAGE,
    image: PLACEHOLDER_IMAGE,
    source_id: 'BBC',
    source: 'BBC',
    creator: 'BBC News',
    pubDate: new Date().toISOString(),
    publishedAt: new Date().toISOString(),
    link: 'https://www.bbc.com/news',
    url: 'https://www.bbc.com/news',
  },
];

const stripHtml = (value = '') => value.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();

const getNamespacedNode = (item, name) => {
  const direct = item.getElementsByTagName(name)[0];
  if (direct) return direct;
  return Array.from(item.getElementsByTagName('*')).find(node => node.localName === name);
};

const getImageFromItem = (item, description) => {
  const thumbnail = getNamespacedNode(item, 'thumbnail');
  const content = getNamespacedNode(item, 'content');
  const enclosure = item.getElementsByTagName('enclosure')[0];
  const descriptionImage = description.match(/<img[^>]+src=["']([^"']+)["']/i)?.[1];

  return (
    thumbnail?.getAttribute('url') ||
    content?.getAttribute('url') ||
    enclosure?.getAttribute('url') ||
    descriptionImage ||
    PLACEHOLDER_IMAGE
  );
};

const parseBbcRss = (xmlText) => {
  if (typeof DOMParser === 'undefined') {
    throw new Error('RSS parser is not available in this runtime');
  }

  const document = new DOMParser().parseFromString(xmlText, 'application/xml');
  const parserError = document.querySelector('parsererror');

  if (parserError) {
    throw new Error('Unable to parse BBC RSS feed');
  }

  return Array.from(document.querySelectorAll('item'))
    .slice(0, NEWS_ARTICLES_COUNT)
    .map((item, index) => {
      const rawDescription = item.querySelector('description')?.textContent || '';
      const link = item.querySelector('link')?.textContent?.trim() || 'https://www.bbc.com/news';
      const pubDate = item.querySelector('pubDate')?.textContent || new Date().toISOString();
      const image = getImageFromItem(item, rawDescription);

      return {
        article_id: `bbc-${index}-${link}`,
        title: item.querySelector('title')?.textContent?.trim() || 'Untitled BBC story',
        description: stripHtml(rawDescription) || 'No description available.',
        image_url: image,
        image,
        source_id: 'BBC',
        source: 'BBC',
        creator: 'BBC News',
        pubDate,
        publishedAt: pubDate,
        link,
        url: link,
      };
    });
};

const fetchBbcFeed = async () => {
  try {
    const response = await axios.get(BBC_RSS_URL, { responseType: 'text', timeout: 8000 });
    return response.data;
  } catch (directError) {
    try {
      const response = await axios.get(`${PROXY_URL}${encodeURIComponent(BBC_RSS_URL)}`, {
        responseType: 'text',
        timeout: 10000,
      });
      return response.data;
    } catch (proxyError) {
      console.error('Error fetching BBC RSS feed:', directError, proxyError);
      throw proxyError;
    }
  }
};

export const getLatestNews = async (searchQuery = null) => {
  try {
    const cachedNews = getLocalStorage(NEWS_CACHE_KEY);
    if (cachedNews && !searchQuery) {
      return cachedNews;
    }

    const xmlText = await fetchBbcFeed();
    const news = parseBbcRss(xmlText);
    const filteredNews = searchQuery
      ? news.filter(article => {
          const query = searchQuery.toLowerCase();
          return (
            article.title.toLowerCase().includes(query) ||
            article.description.toLowerCase().includes(query) ||
            article.source_id.toLowerCase().includes(query)
          );
        })
      : news;

    if (!searchQuery) {
      setLocalStorage(NEWS_CACHE_KEY, news, CACHE_DURATION);
    }

    return filteredNews.slice(0, NEWS_ARTICLES_COUNT);
  } catch (error) {
    console.error('Error loading news:', error);
    const cachedNews = getLocalStorage(NEWS_CACHE_KEY);
    return (cachedNews && cachedNews.length > 0 ? cachedNews : FALLBACK_NEWS).slice(0, NEWS_ARTICLES_COUNT);
  }
};

export const searchNews = async (query) => {
  return getLatestNews(query);
};

export const sortNewsByDate = (news, order = 'desc') => {
  return [...news].sort((a, b) => {
    const dateA = new Date(a.pubDate || a.publishedAt);
    const dateB = new Date(b.pubDate || b.publishedAt);
    return order === 'desc' ? dateB - dateA : dateA - dateB;
  });
};

export const sortNewsBySource = (news) => {
  return [...news].sort((a, b) => {
    const sourceA = a.source_id || a.source || 'Unknown';
    const sourceB = b.source_id || b.source || 'Unknown';
    return sourceA.localeCompare(sourceB);
  });
};

export const getNewsDistribution = (news) => {
  const distribution = {};

  news.forEach(article => {
    const source = article.source_id || article.source || 'Unknown';
    distribution[source] = (distribution[source] || 0) + 1;
  });

  return Object.entries(distribution).map(([source, count]) => ({
    name: source,
    value: count,
  }));
};
