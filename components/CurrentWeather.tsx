import React from 'react';
import { Wind, Droplets, ThermometerSun } from 'lucide-react';
import { WeatherData, GeoLocation } from '../types';
import { getWeatherDescription, getWeatherIcon } from '../utils/weatherHelpers';

interface CurrentWeatherProps {
  data: WeatherData;
  location: GeoLocation;
}

const CurrentWeather: React.FC<CurrentWeatherProps> = ({ data, location }) => {
  const { current_weather, daily } = data;
  
  return (
    <div className="w-full bg-gradient-to-br from-blue-600/30 to-purple-600/30 backdrop-blur-md rounded-3xl p-6 md:p-10 text-white shadow-xl border border-white/10 mb-6">
      <div className="flex flex-col md:flex-row justify-between items-center gap-8">
        
        {/* Main Info */}
        <div className="text-center md:text-right">
          <h2 className="text-3xl font-bold mb-2 flex items-center justify-center md:justify-start gap-2">
            {location.name}
            {location.country_code && <span className="text-sm font-normal opacity-70 bg-white/20 px-2 py-0.5 rounded text-xs">{location.country_code}</span>}
          </h2>
          <p className="text-lg opacity-80 mb-6">
            {new Date().toLocaleDateString('ar-SA', { weekday: 'long', day: 'numeric', month: 'long' })}
          </p>
          
          <div className="flex items-center justify-center md:justify-start gap-4">
            <span className="text-7xl md:text-8xl font-bold tracking-tighter">
              {Math.round(current_weather.temperature)}°
            </span>
            <div className="flex flex-col items-center">
                {getWeatherIcon(current_weather.weathercode, current_weather.is_day, 48)}
                <span className="text-sm font-medium mt-2 max-w-[100px] text-center leading-tight">
                    {getWeatherDescription(current_weather.weathercode)}
                </span>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4 w-full md:w-auto">
          <div className="bg-white/5 rounded-2xl p-4 flex flex-col items-center justify-center hover:bg-white/10 transition-colors">
            <Wind className="w-6 h-6 mb-2 text-blue-300" />
            <span className="text-sm opacity-70">الرياح</span>
            <span className="font-semibold">{current_weather.windspeed} km/h</span>
          </div>
          
          <div className="bg-white/5 rounded-2xl p-4 flex flex-col items-center justify-center hover:bg-white/10 transition-colors">
             {/* OpenMeteo Current doesn't always have humidity in simple endpoint, using hourly[0] approximation if needed, but current_weather usually has basic info.
                 Wait, Open-Meteo current_weather object is limited. We requested `current=...,relative_humidity_2m` in the URL.
                 The types need to match the API response structure properly. The API returns `current` object with these fields now in v1.
             */}
            <Droplets className="w-6 h-6 mb-2 text-blue-300" />
            <span className="text-sm opacity-70">الرطوبة</span>
            {/* Note: In recent Open-Meteo versions, extra current vars are in a separate 'current' object or mixed. 
                Our fetch URL requests &current=temperature_2m,relative_humidity_2m...
                The response structure puts them in `current` object.
            */}
            <span className="font-semibold">
                {(data as any).current?.relative_humidity_2m || (data as any).hourly?.relative_humidity_2m?.[0] || '-'}%
            </span>
          </div>

          <div className="bg-white/5 rounded-2xl p-4 flex flex-col items-center justify-center hover:bg-white/10 transition-colors">
            <ThermometerSun className="w-6 h-6 mb-2 text-yellow-300" />
            <span className="text-sm opacity-70">العظمى</span>
            <span className="font-semibold">{Math.round(daily.temperature_2m_max[0])}°</span>
          </div>

          <div className="bg-white/5 rounded-2xl p-4 flex flex-col items-center justify-center hover:bg-white/10 transition-colors">
            <ThermometerSun className="w-6 h-6 mb-2 text-blue-200 opacity-60" />
            <span className="text-sm opacity-70">الصغرى</span>
            <span className="font-semibold">{Math.round(daily.temperature_2m_min[0])}°</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CurrentWeather;
