import React, { useState, useEffect } from 'react';
import { GeoLocation, WeatherData } from './types';
import { getWeather } from './services/weatherService';
import CitySearch from './components/CitySearch';
import CurrentWeather from './components/CurrentWeather';
import HourlyForecast from './components/HourlyForecast';
import DailyForecast from './components/DailyForecast';
import { CloudRain, Loader2, AlertCircle } from 'lucide-react';

function App() {
  const [location, setLocation] = useState<GeoLocation | null>(null);
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Default location set to Baghdad
  const defaultLocation: GeoLocation = {
    id: 1,
    name: 'بغداد',
    latitude: 33.3152,
    longitude: 44.3661,
    country: 'Iraq',
    country_code: 'IQ',
    elevation: 34,
    timezone: 'Asia/Baghdad'
  };

  const fetchWeather = async (loc: GeoLocation) => {
    setLoading(true);
    setError(null);
    try {
      const data = await getWeather(loc.latitude, loc.longitude);
      if (data) {
        setWeatherData(data);
        setLocation(loc);
      } else {
        setError("فشل في جلب بيانات الطقس، يرجى المحاولة مرة أخرى.");
      }
    } catch (err) {
      setError("حدث خطأ غير متوقع أثناء الاتصال بالخادم.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Load default location on start
    fetchWeather(defaultLocation);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="min-h-screen w-full bg-[#0f172a] text-white selection:bg-blue-500/30 font-sans overflow-x-hidden relative">

      {/* Background Gradients/Blobs */}
      <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-600/20 blur-[120px] pointer-events-none" />
      <div className="fixed bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-purple-600/20 blur-[120px] pointer-events-none" />
      <div className="fixed top-[40%] left-[50%] translate-x-[-50%] w-[50%] h-[50%] rounded-full bg-slate-800/50 blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-4 py-8 relative z-10 max-w-6xl">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12">
          <div className="flex items-center gap-3 select-none">
            <div className="p-3 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl shadow-lg shadow-blue-500/20">
              <CloudRain className="w-8 h-8 text-white" />
            </div>
            <div className="text-right">
              <h1 className="text-2xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-l from-white to-blue-200">
                ITS-Weather
              </h1>
              <p className="text-sm text-blue-200/60 font-light">توقعات دقيقة، أينما كنت</p>
            </div>
          </div>

          <div className="w-full md:w-auto flex-1 md:flex-none flex justify-center md:justify-end min-w-[300px]">
            <CitySearch onLocationSelect={fetchWeather} />
          </div>
        </div>

        {/* Loading State */}
        {loading && !weatherData && (
          <div className="flex flex-col items-center justify-center min-h-[400px] animate-pulse">
            <Loader2 className="w-12 h-12 text-blue-400 animate-spin mb-4" />
            <p className="text-blue-200 font-medium">جاري تحديث بيانات الطقس...</p>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="bg-red-500/10 border border-red-500/20 backdrop-blur-sm text-red-200 p-4 rounded-2xl flex items-center gap-3 mb-8 mx-auto max-w-2xl">
            <AlertCircle className="w-6 h-6 shrink-0" />
            <span className="font-medium">{error}</span>
          </div>
        )}

        {/* Main Content */}
        {!loading && weatherData && location && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-8 duration-700 ease-out">

            {/* Current Weather Hero Section */}
            <CurrentWeather data={weatherData} location={location} />

            {/* Forecast Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Hourly Chart - Takes up 2/3 on large screens */}
              <div className="lg:col-span-2">
                <HourlyForecast data={weatherData} />
              </div>

              {/* 7-Day List - Takes up 1/3 on large screens */}
              <div className="lg:col-span-1">
                <DailyForecast data={weatherData} />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;