import axios from 'axios';

const ISS_POSITION_URL = 'http://api.open-notify.org/iss-now.json';
const ASTRONAUTS_URL = 'http://api.open-notify.org/astros.json';
const NOMINATIM_URL = 'https://nominatim.openstreetmap.org/reverse';
const PROXY_URL = 'https://api.allorigins.win/raw?url=';

const FALLBACK_POSITION = {
  latitude: 0,
  longitude: 0,
  timestamp: new Date(),
  fallback: true,
};

const FALLBACK_ASTRONAUTS = {
  count: 0,
  number: 0,
  names: [],
  people: [],
  astronauts: [],
  fallback: true,
};

const fetchJsonWithProxyFallback = async (url) => {
  try {
    const response = await axios.get(url, { timeout: 8000 });
    return response.data;
  } catch (directError) {
    try {
      const response = await axios.get(`${PROXY_URL}${encodeURIComponent(url)}`, { timeout: 10000 });
      return typeof response.data === 'string' ? JSON.parse(response.data) : response.data;
    } catch (proxyError) {
      console.error(`Unable to fetch ${url}`, directError, proxyError);
      throw proxyError;
    }
  }
};

// Get current ISS position from Open Notify, normalized for the dashboard.
export const getISSPosition = async () => {
  try {
    const data = await fetchJsonWithProxyFallback(ISS_POSITION_URL);
    const latitude = Number(data?.iss_position?.latitude);
    const longitude = Number(data?.iss_position?.longitude);
    const timestamp = data?.timestamp ? new Date(data.timestamp * 1000) : new Date();

    if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) {
      throw new Error('Invalid ISS position payload');
    }

    return { latitude, longitude, timestamp };
  } catch (error) {
    console.error('Error fetching ISS position:', error);
    return { ...FALLBACK_POSITION, timestamp: new Date() };
  }
};

// Get people in space from Open Notify, preserving existing UI fields.
export const getAstronautsInSpace = async () => {
  try {
    const data = await fetchJsonWithProxyFallback(ASTRONAUTS_URL);
    const people = Array.isArray(data?.people)
      ? data.people.map(person => ({
          name: person?.name || 'Unknown astronaut',
          craft: person?.craft || 'Unknown spacecraft',
        }))
      : [];
    const count = Number(data?.number ?? people.length);

    return {
      count: Number.isFinite(count) ? count : people.length,
      number: Number.isFinite(count) ? count : people.length,
      names: people.map(person => person.name),
      people,
      astronauts: people,
    };
  } catch (error) {
    console.error('Error fetching astronauts:', error);
    return FALLBACK_ASTRONAUTS;
  }
};

// Reverse geocoding is best-effort only. The dashboard remains usable if it fails.
export const getLocationName = async (latitude, longitude) => {
  try {
    const response = await axios.get(NOMINATIM_URL, {
      timeout: 8000,
      params: {
        lat: latitude,
        lon: longitude,
        format: 'json',
        zoom: 10,
      },
      headers: {
        'Accept-Language': 'en',
      },
    });

    const address = response.data?.address || {};

    return (
      address.city ||
      address.county ||
      address.state ||
      address.ocean ||
      address.sea ||
      address.region ||
      response.data?.display_name ||
      'International Waters'
    );
  } catch (error) {
    console.error('Error fetching location name:', error);
    return 'International Waters';
  }
};
