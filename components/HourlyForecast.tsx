import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { WeatherData } from '../types';

interface HourlyForecastProps {
  data: WeatherData;
}

const HourlyForecast: React.FC<HourlyForecastProps> = ({ data }) => {
  const chartData = data.hourly.time.slice(0, 24).map((time, index) => ({
    time: new Date(time).toLocaleTimeString('ar-SA', { hour: 'numeric' }),
    temp: Math.round(data.hourly.temperature_2m[index]),
    humidity: data.hourly.relative_humidity_2m[index],
  }));

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-slate-800 border border-slate-700 p-3 rounded-lg shadow-xl text-xs">
          <p className="font-bold mb-1 text-white">{label}</p>
          <p className="text-yellow-400">الحرارة: {payload[0].value}°</p>
          <p className="text-blue-400">الرطوبة: {payload[1]?.value}%</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="w-full bg-white/5 backdrop-blur-md rounded-3xl p-6 border border-white/10 mb-6">
      <h3 className="text-xl font-bold mb-6 text-white flex items-center gap-2">
        <span>توقعات الـ 24 ساعة القادمة</span>
      </h3>
      
      <div className="h-[250px] w-full" dir="ltr">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorTemp" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#facc15" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#facc15" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.1)" />
            <XAxis 
                dataKey="time" 
                tick={{ fill: 'rgba(255,255,255,0.6)', fontSize: 12 }} 
                axisLine={false}
                tickLine={false}
            />
            <YAxis 
                tick={{ fill: 'rgba(255,255,255,0.6)', fontSize: 12 }} 
                axisLine={false}
                tickLine={false}
                unit="°"
            />
            <Tooltip content={<CustomTooltip />} />
            <Area 
                type="monotone" 
                dataKey="temp" 
                stroke="#facc15" 
                strokeWidth={3}
                fillOpacity={1} 
                fill="url(#colorTemp)" 
            />
             {/* Hidden humidity area just for tooltip data */}
            <Area dataKey="humidity" display="none" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default HourlyForecast;
