import { useState, useEffect, useCallback, useRef } from 'react';
import { getISSPosition, getAstronautsInSpace, getLocationName } from '../services/issApi';
import { calculateDistance, calculateSpeed } from '../utils/haversine';
import { ISS_UPDATE_INTERVAL, CHART_MAX_POINTS, POSITION_HISTORY_MAX } from '../utils/constants';

export const useISSData = () => {
  const [position, setPosition] = useState(null);
  const [locations, setLocations] = useState([]);
  const [speedHistory, setSpeedHistory] = useState([]);
  const [astronauts, setAstronauts] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [locationName, setLocationName] = useState('Loading...');
  const previousPositionRef = useRef(null);

  const fetchData = useCallback(async () => {
    try {
      setError(null);
      
      // Fetch ISS position
      const issData = await getISSPosition();
      
      // Calculate speed if we have previous position
      let newSpeed = 0;
      if (previousPositionRef.current) {
        const distance = calculateDistance(
          previousPositionRef.current.latitude,
          previousPositionRef.current.longitude,
          issData.latitude,
          issData.longitude
        );
        const timeSeconds = (issData.timestamp - previousPositionRef.current.timestamp) / 1000;
        newSpeed = calculateSpeed(distance, timeSeconds);
      }

      // Update speed history
      setSpeedHistory(prev => {
        const updated = [...prev, { time: issData.timestamp, speed: newSpeed }];
        return updated.slice(-CHART_MAX_POINTS);
      });

      // Update locations (keep last 15 positions)
      setLocations(prev => {
        const updated = [...prev, { lat: issData.latitude, lng: issData.longitude }];
        return updated.slice(-POSITION_HISTORY_MAX);
      });

      // Get location name
      try {
        const locName = await getLocationName(issData.latitude, issData.longitude);
        setLocationName(locName);
      } catch (locError) {
        console.error('Error getting location name:', locError);
        setLocationName('Unknown Location');
      }

      setPosition({
        ...issData,
        speed: newSpeed,
      });
      previousPositionRef.current = issData;

      // Fetch astronauts
      const astroData = await getAstronautsInSpace();
      setAstronauts(astroData);

      setLoading(false);
    } catch (err) {
      console.error('Error fetching ISS data:', err);
      setError(err.message);
      setLoading(false);
    }
  }, []);

  // Fetch data on component mount
  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // Set up auto-refresh interval
  useEffect(() => {
    const interval = setInterval(fetchData, ISS_UPDATE_INTERVAL);
    return () => clearInterval(interval);
  }, [fetchData]);

  return {
    position,
    locations,
    speedHistory,
    astronauts,
    loading,
    error,
    locationName,
    refresh: fetchData,
  };
};
