import { useState } from "react";
import "./App.css";

function App() {
  const [city, setCity] = useState("");
  const handlechange = (e) => {
    setCity(e.target.value);
  };

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSearch = async () => {
    setLoading(true);
    const api_key = import.meta.env.VITE_API_KEY
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${api_key}`;
    const response = await fetch(url);
    const data = await response.json();
    if (data.cod === 200) {
      setWeather(data);
      setError("");
    } else {
      setError(data.message);
      setWeather(null);
    }
    setLoading(false);
    setCity("")
  };

  const [weather, setWeather] = useState(null);
  let icon = ""

  const condition = weather ? weather.weather[0].main : ""

  if (condition === "Clear") {
  icon = "☀️"
} else if (condition === "Clouds") {
  icon = "☁️"
} else if (condition === "Rain") {
  icon = "🌧️"
} else if (condition === "Snow") {
  icon = "❄️"
} else if (condition === "Thunderstorm") {
  icon = "⛈️"
} else {
  icon = "🌡️"
}

  return (
    <><div className="app">
      <div className="card">
        <h1>Weather App</h1>
        <div className="inputContainer">
          <input
            className="input"
            type="text"
            placeholder="enter your city"
            value={city}
            onChange={handlechange}
             onChange={handlechange}
  onKeyDown={(e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  }}
          ></input>
          <button className="searchBtn" onClick={handleSearch} >
            {" "}
            Search
          </button>
        </div>
        <div className="outputContainer">
          {loading ? (
            <p className="loading">Loading...</p>
          ) : error ? (
            <p className="error">{error}</p>
          ) : weather ? (
            <>
              <p> City: {weather ? weather.name : "--"}</p>
              <p>{icon} {condition}</p>
              <p>
                Temperature:{" "}
                {weather
                  ? (weather.main?.temp - 273.15).toFixed(0) + " °C"
                  : "--"}
              </p>

              <p>Wind: {weather ? weather.wind?.speed + " m/s" : "--"}</p>
            </>
          ) : (
            <>
              <p>City : --</p>
              <p>Temperature : --</p>
              <p>Wind : --</p>
            </>
          )}
        </div>
      </div>
      </div>
    </>
  );
}

export default App;
