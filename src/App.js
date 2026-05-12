import React, { useState } from "react";
import "./App.css";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // API KEY VARIABLE
  const API_KEY = "YOUR_API_KEY_HERE";

  // FETCH WEATHER FUNCTION
  const getWeather = async () => {
    // VALIDATION
    if (city.trim() === "") {
      setError("Please enter a city name");
      setWeather(null);
      return;
    }

    try {
      // LOADING START
      setLoading(true);

      // RESET STATES
      setError("");
      setWeather(null);

      // FETCH API
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );

      // ERROR HANDLING
      if (!response.ok) {
        throw new Error("City not found");
      }

      // CONVERT TO JSON
      const data = await response.json();

      // SAVE DATA
      setWeather(data);
    } catch (err) {
      setError(err.message);
    } finally {
      // STOP LOADING
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <div className="weather-container">
        <h1 className="title">Weather App</h1>

        {/* INPUT */}
        <div className="search-box">
          <input
            type="text"
            placeholder="Enter city name"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />

          <button onClick={getWeather}>Search</button>
        </div>

        {/* LOADING */}
        {loading && <p className="loading">Loading...</p>}

        {/* ERROR */}
        {error && <p className="error">{error}</p>}

        {/* WEATHER DATA */}
        {weather && (
          <div className="weather-card">
            <h2>{weather.name}</h2>

            <h3>{weather.main.temp}°C</h3>

            <p>{weather.weather[0].main}</p>

            <div className="extra-info">
              <p>Humidity: {weather.main.humidity}%</p>
              <p>Wind Speed: {weather.wind.speed} m/s</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;