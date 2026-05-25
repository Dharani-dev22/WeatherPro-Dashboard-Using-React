 function Forecast({ data }) {
  return (
    <div className="forecast">
      <h2 className="forecast-title">5-Day Forecast</h2>
      <div className="forecast-grid">
        {data.map((day, index) => (
          <div key={index} className="forecast-card">
            <div className="forecast-day">{day.day}</div>
            <img 
              src={day.icon} 
              alt={day.condition}
              className="forecast-icon"
            />
            <div className="forecast-temps">
              <span className="temp-max">{day.maxtemp_c}°</span>
              <span className="temp-min">{day.mintemp_c}°</span>
            </div>
            <div className="forecast-condition">{day.condition}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Forecast;