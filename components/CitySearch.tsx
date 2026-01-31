import React, { useState, useEffect, useRef } from 'react';
import { Search, MapPin, Loader2 } from 'lucide-react';
import { searchCity } from '../services/weatherService';
import { GeoLocation } from '../types';

interface CitySearchProps {
  onLocationSelect: (location: GeoLocation) => void;
}

const CitySearch: React.FC<CitySearchProps> = ({ onLocationSelect }) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<GeoLocation[]>([]);
  const [loading, setLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    const timer = setTimeout(async () => {
      if (query.length >= 2) {
        setLoading(true);
        const cities = await searchCity(query);
        setResults(cities);
        setLoading(false);
        setIsOpen(true);
      } else {
        setResults([]);
        setIsOpen(false);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [query]);

  const handleSelect = (city: GeoLocation) => {
    onLocationSelect(city);
    setQuery('');
    setIsOpen(false);
  };

  const handleGetCurrentLocation = () => {
    if (navigator.geolocation) {
      setLoading(true);
      navigator.geolocation.getCurrentPosition(
        async (position) => {
            // Create a pseudo-GeoLocation object
            const location: GeoLocation = {
                id: 0,
                name: "موقعي الحالي",
                latitude: position.coords.latitude,
                longitude: position.coords.longitude,
                country: "",
                country_code: "",
                elevation: 0,
                timezone: "auto"
            };
            onLocationSelect(location);
            setLoading(false);
        },
        (error) => {
            console.error(error);
            setLoading(false);
            alert("تعذر الحصول على الموقع الحالي. يرجى التحقق من الأذونات.");
        }
      );
    } else {
        alert("المتصفح لا يدعم تحديد الموقع الجغرافي.");
    }
  };

  return (
    <div ref={wrapperRef} className="relative w-full max-w-md mx-auto z-50">
      <div className="relative">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="ابحث عن مدينة..."
          className="w-full bg-white/10 backdrop-blur-md border border-white/20 text-white placeholder-gray-300 rounded-full py-3 px-12 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all shadow-lg"
        />
        <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-300 w-5 h-5" />
        
        {loading ? (
           <Loader2 className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-300 w-5 h-5 animate-spin" />
        ) : (
            <button 
                onClick={handleGetCurrentLocation}
                className="absolute left-2 top-1/2 -translate-y-1/2 p-2 hover:bg-white/10 rounded-full transition-colors"
                title="استخدام موقعي الحالي"
            >
                <MapPin className="text-blue-300 w-5 h-5" />
            </button>
        )}
      </div>

      {isOpen && results.length > 0 && (
        <div className="absolute w-full mt-2 bg-slate-800/90 backdrop-blur-xl border border-white/10 rounded-xl shadow-2xl overflow-hidden max-h-60 overflow-y-auto">
          {results.map((city) => (
            <button
              key={city.id}
              onClick={() => handleSelect(city)}
              className="w-full text-right px-4 py-3 hover:bg-white/10 transition-colors flex items-center gap-3 border-b border-white/5 last:border-0"
            >
              <MapPin className="w-4 h-4 text-gray-400 shrink-0" />
              <div>
                <span className="block font-medium text-white">{city.name}</span>
                <span className="text-xs text-gray-400">
                  {city.country} {city.elevation ? `• ${city.elevation}m` : ''}
                </span>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default CitySearch;
