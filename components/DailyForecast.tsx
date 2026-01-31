import React from 'react';
import { WeatherData } from '../types';
import { getWeatherIcon, getWeatherDescription, formatDate } from '../utils/weatherHelpers';
import { Droplets } from 'lucide-react';

interface DailyForecastProps {
  data: WeatherData;
}

const DailyForecast: React.FC<DailyForecastProps> = ({ data }) => {
  const { daily } = data;

  return (
    <div className="w-full bg-white/5 backdrop-blur-md rounded-3xl p-6 border border-white/10">
      <h3 className="text-xl font-bold mb-4 text-white">توقعات 7 أيام</h3>
      
      <div className="space-y-4">
        {daily.time.map((time, index) => (
          <div 
            key={time}
            className="flex items-center justify-between p-3 hover:bg-white/5 rounded-xl transition-colors cursor-default group"
          >
            {/* Day Name */}
            <div className="w-24 font-medium text-white/90">
              {index === 0 ? 'اليوم' : formatDate(time)}
            </div>

            {/* Icon & Prob */}
            <div className="flex flex-col items-center justify-center flex-1">
                <div className="flex items-center gap-2">
                    {getWeatherIcon(daily.weather_code[index], 1, 20)}
                    <span className="text-sm text-white/60 hidden sm:inline-block">
                        {getWeatherDescription(daily.weather_code[index])}
                    </span>
                </div>
                {daily.precipitation_probability_max[index] > 0 && (
                     <div className="flex items-center gap-1 mt-1 text-xs text-blue-300">
                        <Droplets size={10} />
                        <span>{daily.precipitation_probability_max[index]}%</span>
                     </div>
                )}
            </div>

            {/* Temp Range */}
            <div className="flex items-center gap-4 w-32 justify-end">
              <span className="font-bold text-white text-lg">
                {Math.round(daily.temperature_2m_max[index])}°
              </span>
              <span className="text-white/50 text-sm">
                {Math.round(daily.temperature_2m_min[index])}°
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DailyForecast;
