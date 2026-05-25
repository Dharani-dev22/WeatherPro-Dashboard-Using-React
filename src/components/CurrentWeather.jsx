function CurrentWeather({ data }) {
  const { location, current } = data;
  
  const currentDate = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <div className="current-weather">
      <div className="location-header">
        <h1 className="location-title">{location.displayTitle}</h1>
        <p className="current-date">{currentDate}</p>
      </div>

      <div className="weather-main">
        <div className="weather-icon-container">
          <img 
            src={current.icon} 
            alt={current.condition}
            className="weather-icon-large"
          />
        </div>
        <div className="temperature-display">
          <div className="temp-large">{current.temp_c}°C</div>
          <div className="temp-alt">| {current.temp_f}°F</div>
        </div>
      </div>

      <div className="condition-text">{current.condition}</div>

      <div className="weather-details">
        <div className="detail-item">
          <span className="detail-icon">💧</span>
          <div className="detail-info">
            <span className="detail-value">{current.humidity}%</span>
            <span className="detail-label">Humidity</span>
          </div>
        </div>
        
        <div className="detail-item">
          <span className="detail-icon">💨</span>
          <div className="detail-info">
            <span className="detail-value">{current.wind_kph} km/h</span>
            <span className="detail-label">Wind speed</span>
          </div>
        </div>

        <div className="detail-item">
          <span className="detail-icon">🌡️</span>
          <div className="detail-info">
            <span className="detail-value">{current.feelslike_c}°C</span>
            <span className="detail-label">Feels like</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CurrentWeather;