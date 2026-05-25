import { useState } from 'react';
import './SearchBar.css';

function SearchBar({ onSearch }) {
  const [city, setCity] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (city.trim()) {
      onSearch(city);
    }
  };

  const handleChange = (e) => {
    setCity(e.target.value);
  };

  return (
    <form onSubmit={handleSubmit} className="search-form">
      <input
        type="text"
        className="search-input"
        placeholder="Search city, state, or country..."
        value={city}
        onChange={handleChange}
      />
      <button type="submit" className="search-button">
        <span className="search-icon">🔍</span>
      </button>
    </form>
  );
}

export default SearchBar;