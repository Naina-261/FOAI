import axios from 'axios';
import { ISS_API_BASE, ISS_NOW_ENDPOINT, ASTROS_ENDPOINT, NOMINATIM_BASE, REVERSE_GEOCODE_ENDPOINT } from '../utils/constants';

// Get current ISS position
export const getISSPosition = async () => {
  try {
    const response = await axios.get(`${ISS_API_BASE}${ISS_NOW_ENDPOINT}`);
    return {
      latitude: Number(response.data.iss_position.latitude),
      longitude: Number(response.data.iss_position.longitude),
      timestamp: new Date(response.data.timestamp * 1000),
    };
  } catch (error) {
    console.error('Error fetching ISS position:', error);
    throw error;
  }
};

// Get astronauts in space
export const getAstronautsInSpace = async () => {
  try {
    const response = await axios.get(`${ISS_API_BASE}${ASTROS_ENDPOINT}`);
    return {
      count: response.data.number,
      astronauts: response.data.people,
    };
  } catch (error) {
    console.error('Error fetching astronauts:', error);
    throw error;
  }
};

// Get location name from coordinates using reverse geocoding
export const getLocationName = async (latitude, longitude) => {
  try {
    const response = await axios.get(`${NOMINATIM_BASE}${REVERSE_GEOCODE_ENDPOINT}`, {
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
    
    const address = response.data.address || {};
    
    // Try to get meaningful location
    return (
      address.city ||
      address.county ||
      address.state ||
      address.ocean ||
      address.sea ||
      address.region ||
      response.data.display_name ||
      'International Waters'
    );
  } catch (error) {
    console.error('Error fetching location name:', error);
    return 'Unknown Location';
  }
};
