// OpenWeatherMap API configuration
// Get your free API key from: https://openweathermap.org/api
const API_KEY = '9745d24da39009ed10ed41b058b6f4bd';
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

// Popular cities for initial display
const DEFAULT_CITIES = ['London', 'New York', 'Tokyo', 'Paris', 'Sydney', 'Dubai'];

// Fetch weather data for a city
export const fetchWeatherByCity = async (city) => {
  try {
    const response = await fetch(
      `${BASE_URL}/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`
    );

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || `City "${city}" not found`);
    }
    
    const data = await response.json();
    return formatWeatherData(data);
  } catch (error) {
    throw error;
  }
};

// Fetch weather for multiple cities
export const fetchMultipleCities = async (cities = DEFAULT_CITIES) => {
  try {
    const promises = cities.map(city => fetchWeatherByCity(city));
    const results = await Promise.allSettled(promises);
    
    // Filter successful results and extract data
    const successful = results
      .filter(result => result.status === 'fulfilled')
      .map(result => result.value);
      
    // Collect errors
    const errors = results
      .filter(result => result.status === 'rejected')
      .map(result => result.reason.message);
      
    return { data: successful, errors };
  } catch (error) {
    throw error;
  }
};

// Format weather data for consistent display
const formatWeatherData = (data) => {
  return {
    id: data.id,
    city: data.name,
    country: data.sys.country,
    temperature: Math.round(data.main.temp),
    feelsLike: Math.round(data.main.feels_like),
    humidity: data.main.humidity,
    windSpeed: data.wind.speed,
    description: data.weather[0].description,
    icon: data.weather[0].icon,
    iconUrl: `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`,
    minTemp: Math.round(data.main.temp_min),
    maxTemp: Math.round(data.main.temp_max),
  };
};

// Search for cities (using OpenWeatherMap's geocoding)
export const searchCities = async (query) => {
  try {
    const response = await fetch(
      `https://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(query)}&limit=5&appid=${API_KEY}`
    );
    
    if (!response.ok) {
      throw new Error('Failed to search cities');
    }
    
    const data = await response.json();
    return data.map(city => ({
      name: city.name,
      country: city.country,
      lat: city.lat,
      lon: city.lon,
    }));
  } catch (error) {
    throw error;
  }
};