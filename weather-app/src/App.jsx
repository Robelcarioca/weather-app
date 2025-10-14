import { useState } from "react";
import axios from "axios";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import "./index.css";

function App() {
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const API_KEY = "217497d3e2aab7f66a2f5b790c84c46b"; // 🔑 replace this

  const fetchWeather = async (city) => {
    try {
      setError("");
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;
      const res = await axios.get(url);
      setWeather(res.data);
    } catch (err) {
      setError("City not found 😔");
      setWeather(null);
    }
  };

  return (
    <div className="app">
      <h1>Weather App 🌤️</h1>
      <SearchBar onSearch={fetchWeather} />
      {error && <p className="error">{error}</p>}
      {weather && <WeatherCard data={weather} />}
    </div>
  );
}

export default App;
