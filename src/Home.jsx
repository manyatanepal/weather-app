import axios from "axios";
import { useEffect, useState } from "react";
import "./App.css";

function Home() {
  const [weatherData, setWeatherData] = useState(null);
  const [city, setCity] = useState("Kathmandu");

  const [unit, setUnit] = useState(
    localStorage.getItem("unit") === "imperial" ? "F" : "C"
  );

  const [darkTheme, setDarkTheme] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch weather data from OpenWeatherMap API
  const fetchWeather = async (city) => {
    try {
      setLoading(true);
      setError("");
      
      const response = await axios.get(
  `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=299a3620fedd36b16bf1da9d5d358085&units=metric`
);

      console.log(response.data);
      setWeatherData(response.data);

    } catch (error) {
      setWeatherData(null);
      setError("Unable to fetch weather data. Please try again.");
      console.log("Error fetching weather:", error);

    } finally {
      setLoading(false);
    }
  };

  // Fetch weather when the selected city changes
  useEffect(() => {
    fetchWeather(city);
  }, [city]);

  // Save temperature preference in Local Storage
  useEffect(() => {
    localStorage.setItem(
      "unit",
      unit === "C" ? "metric" : "imperial"
    );
  }, [unit]);

  // Change temperature unit
  const handleUnitChange = () => {
    const newUnit = unit === "C" ? "F" : "C";
    setUnit(newUnit);
  };

  // Convert Celsius to Fahrenheit
  const convertTemperature = (temperature) => {
    return unit === "C"
      ? temperature.toFixed(1)
      : (temperature * 9 / 5 + 32).toFixed(1);
  };

  // Change theme
  const handleThemeChange = () => {
    setDarkTheme(!darkTheme);
  };

  return (
    <div className={`app-shell${darkTheme ? " dark-theme" : ""}`}>

      {/* Header */}
      <header className="app-header">
        <h1>Welcome to Weather App</h1>

        <button
          className="theme-toggle"
          type="button"
          aria-label={`Switch to ${darkTheme ? "light" : "dark"} theme`}
          aria-pressed={darkTheme}
          onClick={handleThemeChange}
        >
          {darkTheme ? "Light theme" : "Dark theme"}
        </button>
      </header>

      {/* Welcome Section */}
      <section className="welcome-section">
        <p>
          Check the current weather conditions of your favorite cities.
          Get temperature, humidity, wind speed, and more in one place.
        </p>
      </section>

      {/* Weather Layout */}
      <div className="weather-layout">

        {/* Left Side */}
        <div className="weather-left">
          <h3>Today's Weather</h3>

          <p>Select a city to check its current weather.</p>

          <select
            className="city-select"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          >
            <option value="Kathmandu">Kathmandu, Nepal</option>
            <option value="London">London , UK</option>
            <option value="Tokyo">Tokyo , Japan</option>
            <option value="New York">New York, USA</option>
            <option value="Sydney">Sydney , Australia</option>
          </select>
        </div>

        {/* Right Side */}
        <div className="weather-right">

          {/* Loading Message */}
          {loading && <p>Loading weather...</p>}

          {/* Error Message */}
          {error && <p>{error}</p>}

          {/* Weather Information */}
          {weatherData && !loading && (
            <>
              <div className="temperature-row">
                <h2>
                  Temperature: {convertTemperature(weatherData.main.temp)}°{unit}
                </h2>

                <button
                  className="unit-toggle"
                  type="button"
                  onClick={handleUnitChange}
                >
                  Change to {unit === "C" ? "Fahrenheit" : "Celsius"}
                </button>
              </div>

              <div className="weather-details">

                <p className="weather-description">
                  {weatherData.weather[0].description}
                </p>

                <div className="weather-grid">

                  <div className="weather-item">
                    <dt>Feels like</dt>
                    <dd>
                      {convertTemperature(weatherData.main.feels_like)}°{unit}
                    </dd>
                  </div>

                  <div className="weather-item">
                    <dt>Humidity</dt>
                    <dd>{weatherData.main.humidity}%</dd>
                  </div>

                  <div className="weather-item">
                    <dt>Wind speed</dt>
                    <dd>{weatherData.wind.speed} m/s</dd>
                  </div>

                  <div className="weather-item">
                    <dt>Pressure</dt>
                    <dd>{weatherData.main.pressure} hPa</dd>
                  </div>

                  <div className="weather-item">
                    <dt>Cloud cover</dt>
                    <dd>{weatherData.clouds.all}%</dd>
                  </div>

                </div>
              </div>
            </>
          )}

        </div>
      </div>
    </div>
  );
}

export default Home;
