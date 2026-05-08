// LocalStorage utility functions
import { CHAT_MAX_MESSAGES } from './constants';

const CACHE_PREFIX = 'iss_dashboard_';

export const setLocalStorage = (key, value, expirationMinutes = null) => {
  const data = {
    value,
    timestamp: Date.now(),
    expiration: expirationMinutes ? Date.now() + expirationMinutes * 60000 : null,
  };
  localStorage.setItem(`${CACHE_PREFIX}${key}`, JSON.stringify(data));
};

export const getLocalStorage = (key) => {
  const item = localStorage.getItem(`${CACHE_PREFIX}${key}`);
  if (!item) return null;

  let data;
  try {
    data = JSON.parse(item);
  } catch {
    localStorage.removeItem(`${CACHE_PREFIX}${key}`);
    return null;
  }
  
  // Check if expired
  if (data.expiration && data.expiration < Date.now()) {
    localStorage.removeItem(`${CACHE_PREFIX}${key}`);
    return null;
  }

  return data.value;
};

export const removeLocalStorage = (key) => {
  localStorage.removeItem(`${CACHE_PREFIX}${key}`);
};

export const clearLocalStorage = () => {
  const keys = Object.keys(localStorage);
  keys.forEach(key => {
    if (key.startsWith(CACHE_PREFIX)) {
      localStorage.removeItem(key);
    }
  });
};

export const getTheme = () => {
  return localStorage.getItem('theme') || 'light';
};

export const setTheme = (theme) => {
  localStorage.setItem('theme', theme);
};

export const getChatHistory = () => {
  return getLocalStorage('chat_history') || [];
};

export const setChatHistory = (messages) => {
  setLocalStorage('chat_history', messages.slice(-CHAT_MAX_MESSAGES));
};
