import { useState } from 'react';
import SearchBar from './components/SearchBar';
import CurrentWeather from './components/CurrentWeather';
import Forecast from './components/Forecast';
import './App.css';

function App() {
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const API_KEY = '4428e2b3fbd545458fe145609262505';

  const fetchWeather = async (searchQuery) => {
    if (!searchQuery.trim()) {
      setError('Please enter a location');
      return;
    }

    setLoading(true);
    setError(null);

    // Explicitly clean the string to prevent fuzzy-search glitches
    let cleanQuery = searchQuery.trim();
    if (cleanQuery.toLowerCase().replace(/\s+/g, '') === 'tamilnadu') {
      cleanQuery = 'Tamil Nadu';
    }

    try {
      // Make a single, direct API call using the cleaned query
      const response = await fetch(
        `https://api.weatherapi.com/v1/forecast.json?key=${API_KEY}&q=${encodeURIComponent(cleanQuery)}&days=5&aqi=no`
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error?.message || 'Location not found. Please check your spelling.');
      }

      const data = await response.json();

      const processedData = {
        location: {
          name: data.location.name,
          region: data.location.region,
          country: data.location.country,
          displayTitle: formatLocationTitle(data.location),
        },
        current: {
          temp_c: Math.round(data.current.temp_c),
          temp_f: Math.round(data.current.temp_f),
          condition: data.current.condition.text,
          icon: data.current.condition.icon,
          humidity: data.current.humidity,
          wind_kph: data.current.wind_kph,
          wind_mph: data.current.wind_mph,
          feelslike_c: Math.round(data.current.feelslike_c),
          feelslike_f: Math.round(data.current.feelslike_f),
        },
        forecast: data.forecast.forecastday.map(day => ({
          date: day.date,
          day: new Date(day.date).toLocaleDateString('en-US', { weekday: 'short' }),
          maxtemp_c: Math.round(day.day.maxtemp_c),
          maxtemp_f: Math.round(day.day.maxtemp_f),
          mintemp_c: Math.round(day.day.mintemp_c),
          mintemp_f: Math.round(day.day.mintemp_f),
          condition: day.day.condition.text,
          icon: day.day.condition.icon,
        }))
      };

      setWeatherData(processedData);
      setError(null);
    } catch (err) {
      setError(err.message);
      setWeatherData(null);
    } finally {
      setLoading(false);
    }
  };

  const formatLocationTitle = (location) => {
    const { name, region, country } = location;
    
    if (!region || region === name) {
      return `${name}, ${country}`;
    }
    
    if (name && region && country) {
      if (country === 'India' && region && region.length > 0) {
        if (name.includes('Quarters') || name.includes('Board') || name.includes('Government')) {
          return `${region}, ${country}`;
        }
        return `${name}, ${region}, ${country}`;
      }
      return `${name}, ${region}, ${country}`;
    }
    
    return name || 'Unknown Location';
  };

  const handleSearch = (city) => {
    fetchWeather(city);
  };

  return (
    <div className="app">
      <div className="container">
        <SearchBar onSearch={handleSearch} />
        
        {loading && (
          <div className="loading">
            <div className="spinner"></div>
            <p>Loading weather data...</p>
          </div>
        )}

        {error && (
          <div className="error">
            <span className="error-icon">⚠️</span>
            <p>{error}</p>
            <p className="error-hint">
              Try searching for:
              <br />• A city name (e.g., "Chennai", "Mumbai")
              <br />• A city with state (e.g., "Chennai, Tamil Nadu")
              <br />• A country name (e.g., "India", "United States")
            </p>
          </div>
        )}

        {!loading && !error && !weatherData && (
          <div className="welcome">
            <div className="welcome-icon">🌤️</div>
            <h2>Welcome to Weather App</h2>
            <p>Search for any global city, state, or country to unlock analytics.</p>
          </div>
        )}

        {!loading && !error && weatherData && (
          <>
            <CurrentWeather data={weatherData} />
            <Forecast data={weatherData.forecast} />
          </>
        )}

       <footer className="footer">
          <p>
            Coded by <span className="highlight">Pondharani Devendra</span> © {new Date().getFullYear()}
          </p>
          <div className="footer-links">
            <a href="https://github.com/Dharani-dev22" target="_blank" rel="noreferrer">GitHub</a>
            <span className="divider">•</span>
            <a href="https://www.linkedin.com/in/pondharani-devendra-a809b339b/" target="_blank" rel="noreferrer">LinkedIn</a>
          </div>
          <p className="api-attribution">
            Powered by <a href="https://www.weatherapi.com/" target="_blank" rel="noreferrer">WeatherAPI.com</a>
          </p>
        </footer>
      </div>
    </div>
  );
}

export default App;