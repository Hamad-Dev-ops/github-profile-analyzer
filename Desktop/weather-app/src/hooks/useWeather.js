import { useState, useEffect, useCallback } from 'react';
import { fetchMultipleCities, fetchWeatherByCity } from '../services/weatherService';

export const useWeather = (initialCities = []) => {
  const [weatherData, setWeatherData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  // Load initial weather data
  const loadWeather = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    try {
      const result = await fetchMultipleCities(initialCities);
      setWeatherData(result.data);
      if (result.errors.length > 0) {
        setError(`Some cities couldn't be loaded: ${result.errors.join(', ')}`);
      }
    } catch (err) {
      setError(err.message || 'Failed to load weather data');
      setWeatherData([]);
    } finally {
      setLoading(false);
    }
  }, [initialCities]);

  // Search for a city and add it
  const searchAndAddCity = useCallback(async (cityName) => {
    if (!cityName.trim()) return;
    
    setLoading(true);
    setError(null);
    
    try {
      const data = await fetchWeatherByCity(cityName.trim());
      
      // Check if city already exists
      const exists = weatherData.some(city => city.city === data.city && city.country === data.country);
      if (exists) {
        setError(`"${data.city}" is already in your list`);
        setLoading(false);
        return;
      }
      
      setWeatherData(prev => [...prev, data]);
      setSearchQuery('');
    } catch (err) {
      setError(err.message || `Could not find city "${cityName}"`);
    } finally {
      setLoading(false);
    }
  }, [weatherData]);

  // Remove a city from the list
  const removeCity = useCallback((cityId) => {
    setWeatherData(prev => prev.filter(city => city.id !== cityId));
  }, []);

  // Refresh all data
  const refreshData = useCallback(async () => {
    await loadWeather();
  }, [loadWeather]);

  // Auto-load on mount
  useEffect(() => {
    loadWeather();
  }, [loadWeather]);

  return {
    weatherData,
    loading,
    error,
    searchQuery,
    setSearchQuery,
    searchAndAddCity,
    removeCity,
    refreshData,
  };
};