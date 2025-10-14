export default function WeatherCard({ data }) {
  const { name, main, weather, wind } = data;
  return (
    <div className="weather-card">
      <h2>{name}</h2>
      <p>{weather[0].main}</p>
      <h1>{Math.round(main.temp)}°C</h1>
      <div className="details">
        <p>Humidity: {main.humidity}%</p>
        <p>Wind: {wind.speed} m/s</p>
      </div>
    </div>
  );
}
