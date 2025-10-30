import { Cloud, Droplets, Wind, Clock } from 'lucide-react';
import { getWeatherDescription, formatTime, getCurrentHumidity } from '../utils/weatherUtils';

export const WeatherCard = ({ weather, cityName, country }) => {
  const { current_weather, hourly } = weather;
  const humidity = getCurrentHumidity(hourly);

  return (
    <div className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl p-8 md:p-12 w-full max-w-2xl transform transition-all duration-500 hover:scale-[1.02]">
      <div className="text-center mb-8">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-2">
          {cityName}
        </h2>
        <p className="text-lg text-slate-600">{country}</p>
      </div>

      <div className="flex flex-col items-center mb-8">
        <div className="text-7xl md:text-8xl font-bold text-slate-800 mb-4">
          {Math.round(current_weather.temperature)}°C
        </div>
        <div className="flex items-center gap-2 text-xl md:text-2xl text-slate-700">
          <Cloud className="w-6 h-6" />
          <span>{getWeatherDescription(current_weather.weathercode)}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-slate-50 rounded-2xl p-6 flex flex-col items-center transform transition-all duration-300 hover:bg-slate-100">
          <Wind className="w-8 h-8 text-slate-600 mb-3" />
          <div className="text-sm text-slate-500 mb-1">Wind Speed</div>
          <div className="text-2xl font-semibold text-slate-800">
            {Math.round(current_weather.windspeed)} km/h
          </div>
        </div>

        <div className="bg-slate-50 rounded-2xl p-6 flex flex-col items-center transform transition-all duration-300 hover:bg-slate-100">
          <Droplets className="w-8 h-8 text-slate-600 mb-3" />
          <div className="text-sm text-slate-500 mb-1">Humidity</div>
          <div className="text-2xl font-semibold text-slate-800">{humidity}%</div>
        </div>

        <div className="bg-slate-50 rounded-2xl p-6 flex flex-col items-center transform transition-all duration-300 hover:bg-slate-100">
          <Clock className="w-8 h-8 text-slate-600 mb-3" />
          <div className="text-sm text-slate-500 mb-1">Last Updated</div>
          <div className="text-2xl font-semibold text-slate-800">
            {formatTime(current_weather.time)}
          </div>
        </div>
      </div>
    </div>
  );
};
