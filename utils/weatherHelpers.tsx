import React from 'react';
import { 
  Sun, CloudSun, Cloud, CloudFog, CloudRain, 
  CloudLightning, CloudSnow, Snowflake, Moon, CloudMoon
} from 'lucide-react';

export const getWeatherDescription = (code: number): string => {
  switch (code) {
    case 0: return 'سماء صافية';
    case 1: return 'غائم جزئياً بصورة خفيفة';
    case 2: return 'غائم جزئياً';
    case 3: return 'غائم كلياً';
    case 45: return 'ضباب';
    case 48: return 'ضباب جليدي';
    case 51: return 'رذاذ خفيف';
    case 53: return 'رذاذ متوسط';
    case 55: return 'رذاذ كثيف';
    case 56: return 'رذاذ متجمد خفيف';
    case 57: return 'رذاذ متجمد كثيف';
    case 61: return 'مطر خفيف';
    case 63: return 'مطر متوسط';
    case 65: return 'مطر غزير';
    case 66: return 'مطر متجمد خفيف';
    case 67: return 'مطر متجمد غزير';
    case 71: return 'تساقط ثلوج خفيف';
    case 73: return 'تساقط ثلوج متوسط';
    case 75: return 'تساقط ثلوج كثيف';
    case 77: return 'حبيبات ثلجية';
    case 80: return 'زخات مطر خفيفة';
    case 81: return 'زخات مطر متوسطة';
    case 82: return 'زخات مطر عنيفة';
    case 85: return 'زخات ثلجية خفيفة';
    case 86: return 'زخات ثلجية غزيرة';
    case 95: return 'عاصفة رعدية';
    case 96: return 'عاصفة رعدية مع برد خفيف';
    case 99: return 'عاصفة رعدية مع برد كثيف';
    default: return 'غير معروف';
  }
};

export const getWeatherIcon = (code: number, isDay: number = 1, size: number = 24) => {
  const props = { size, className: "text-white" };
  
  // Clear sky
  if (code === 0) return isDay ? <Sun {...props} className="text-yellow-400" /> : <Moon {...props} className="text-blue-200" />;
  
  // Cloudy
  if (code === 1 || code === 2) return isDay ? <CloudSun {...props} className="text-yellow-200" /> : <CloudMoon {...props} className="text-blue-300" />;
  if (code === 3) return <Cloud {...props} className="text-gray-300" />;
  
  // Fog
  if (code === 45 || code === 48) return <CloudFog {...props} className="text-gray-400" />;
  
  // Drizzle/Rain
  if ([51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82].includes(code)) return <CloudRain {...props} className="text-blue-400" />;
  
  // Snow
  if ([71, 73, 75, 77, 85, 86].includes(code)) return <Snowflake {...props} className="text-cyan-200" />;
  
  // Thunderstorm
  if ([95, 96, 99].includes(code)) return <CloudLightning {...props} className="text-purple-400" />;

  return <Sun {...props} />;
};

export const formatDate = (dateString: string) => {
  const date = new Date(dateString);
  return new Intl.DateTimeFormat('ar-SA', { weekday: 'long' }).format(date);
};

export const formatTime = (isoString: string) => {
  const date = new Date(isoString);
  return new Intl.DateTimeFormat('ar-SA', { hour: 'numeric', minute: 'numeric' }).format(date);
};
