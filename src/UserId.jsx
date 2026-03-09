import { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";

function UserId({ setRole }) {

  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const API_URL =
    "https://api.open-meteo.com/v1/forecast?latitude=17.9&longitude=79.6&current_weather=true";

  const fetchWeather = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      setWeather(data.current_weather);
    } catch (error) {
      console.error("Failed to fetch weather:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchWeather();
  }, [fetchWeather]);

  const logout = () => {
    localStorage.removeItem("role");
    if (setRole) setRole(null);
    navigate("/");
  };

  return (
    <div className="dashboard-bg">

      <div className="dashboard-container">

        <div className="dashboard-header">
          <h2>User Dashboard</h2>

          <button className="logout-btn" onClick={logout}>
            Logout
          </button>
        </div>

        <div className="weather-card">

          <h4 className="weather-title">Current Weather</h4>

          {loading ? (
            <div className="loader"></div>
          ) : weather ? (
            <>
              <h1 className="temperature">
                {weather.temperature}°C
              </h1>

              <p className="wind">
                Wind: {weather.windspeed} km/h
              </p>

              <button
                className="refresh-btn"
                onClick={fetchWeather}
              >
                Refresh Data
              </button>
            </>
          ) : (
            <p className="error">
              Unable to load weather data.
            </p>
          )}

          <div className="location">
            Location: 17.9°N, 79.6°E
          </div>

        </div>

      </div>

    </div>
  );
}

export default UserId;