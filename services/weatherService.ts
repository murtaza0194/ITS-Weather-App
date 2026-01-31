import { GeocodingResponse, WeatherData, GeoLocation } from '../types';

const GEO_API_URL = 'https://geocoding-api.open-meteo.com/v1/search';
const WEATHER_API_URL = 'https://api.open-meteo.com/v1/forecast';

export const searchCity = async (query: string): Promise<GeoLocation[]> => {
  if (!query || query.length < 2) return [];
  
  try {
    const url = `${GEO_API_URL}?name=${encodeURIComponent(query)}&count=5&language=ar&format=json`;
    const response = await fetch(url);
    if (!response.ok) throw new Error('Failed to fetch cities');
    
    const data: GeocodingResponse = await response.json();
    return data.results || [];
  } catch (error) {
    console.error("Search error:", error);
    return [];
  }
};

export const getWeather = async (lat: number, lon: number): Promise<WeatherData | null> => {
  try {
    const params = new URLSearchParams({
      latitude: lat.toString(),
      longitude: lon.toString(),
      current_weather: 'true',
      hourly: 'temperature_2m,relative_humidity_2m,weather_code,precipitation_probability',
      daily: 'weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,precipitation_probability_max',
      timezone: 'auto',
      forecast_days: '7'
    });

    const response = await fetch(`${WEATHER_API_URL}?${params.toString()}`);
    if (!response.ok) throw new Error('Failed to fetch weather data');

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Weather fetch error:", error);
    return null;
  }
};
