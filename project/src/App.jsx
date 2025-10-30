import { useState } from 'react';
import { SearchBar } from './components/SearchBar.jsx';
import { WeatherCard } from './components/WeatherCard.jsx';
import { ErrorMessage } from './components/ErrorMessage.jsx';
import { searchCity, getWeatherData } from './services/weatherService';
import { getBackgroundGradient } from './utils/weatherUtils';

function App() {
  const [weather, setWeather] = useState(null);
  const [cityInfo, setCityInfo] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSearch = async (cityName) => {
    setIsLoading(true);
    setError(null);

    try {
      const cities = await searchCity(cityName);
      const selectedCity = cities[0];

      const weatherData = await getWeatherData(
        selectedCity.latitude,
        selectedCity.longitude
      );

      setWeather(weatherData);
      setCityInfo(selectedCity);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'An unexpected error occurred'
      );
      setWeather(null);
      setCityInfo(null);
    } finally {
      setIsLoading(false);
    }
  };

  const backgroundClass = weather
    ? getBackgroundGradient(weather.current_weather.weathercode)
    : 'from-blue-500 via-cyan-400 to-teal-300';

  return (
    <div
      className={`min-h-screen bg-gradient-to-br ${backgroundClass} flex flex-col items-center justify-center p-4 transition-all duration-700`}
    >
      <div className="text-center mb-12">
        <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 drop-shadow-lg">
          Weather Now
        </h1>
        <p className="text-xl text-white/90 drop-shadow">
          Get current weather conditions for any city
        </p>
      </div>

      <SearchBar onSearch={handleSearch} isLoading={isLoading} />

      {error && <ErrorMessage message={error} />}

      {weather && cityInfo && (
        <WeatherCard
          weather={weather}
          cityName={cityInfo.name}
          country={cityInfo.country}
        />
      )}
    </div>
  );
}

export default App;
