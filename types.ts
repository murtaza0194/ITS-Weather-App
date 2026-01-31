// Geocoding Types
export interface GeoLocation {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  elevation: number;
  country_code: string;
  country: string;
  timezone: string;
}

export interface GeocodingResponse {
  results?: GeoLocation[];
}

// Weather Types
export interface CurrentWeather {
  temperature: number;
  windspeed: number;
  winddirection: number;
  weathercode: number;
  is_day: number;
  time: string;
}

export interface HourlyWeather {
  time: string[];
  temperature_2m: number[];
  relative_humidity_2m: number[];
  precipitation_probability: number[];
  weather_code: number[];
}

export interface DailyWeather {
  time: string[];
  weather_code: number[];
  temperature_2m_max: number[];
  temperature_2m_min: number[];
  sunrise: string[];
  sunset: string[];
  precipitation_probability_max: number[];
}

export interface WeatherData {
  current_weather: CurrentWeather;
  hourly: HourlyWeather;
  daily: DailyWeather;
  current_units: {
    temperature: string;
    windspeed: string;
  };
}
