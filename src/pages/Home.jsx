import React, { useState, useEffect } from "react";
import DisplayCard from '../components/DisplayCard';
import SearchBar from "../components/SearchBar";
import Navbar from "../components/Navbar";


const API_KEY = import.meta.env.VITE_API_KEY;

export default function Home() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [unit, setUnit] = useState("C"); 



  //  Fetch the previous weather data fro local storage when the app is opened.
  useEffect(() => {
    const last = localStorage.getItem("lastCity");
    const lastUnit = localStorage.getItem("unit");
    if (last) {
      setCity(last);
      fetchWeather(last, lastUnit || "C");
    }
    if (lastUnit) setUnit(lastUnit);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);


  // Accessing the open weather api to get realtime weather data.
  async function fetchWeather(q, targetUnit = unit) {
    if (!q) return;
    setLoading(true);
    setError("");
    setWeather(null);
    
    // try-catch for proper error handling
    try {
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
        q
      )}&appid=${API_KEY}`;
      const res = await fetch(url);
      if (!res.ok) {
        if (res.status === 404) throw new Error("City not found");
        else throw new Error("Failed to fetch weather");
      }
      const data = await res.json();

      // Temperature conversion from Kelvin to Celsius and Fahrenheit
      const kelvin = data.main.temp;
      const celsius = kelvin - 273.15;
      const fahrenheit = (celsius * 9) / 5 + 32;
      const weatherObj = {
        city: `${data.name}, ${data.sys?.country || ""}`,
        description: data.weather?.[0]?.description || "",
        main: data.weather?.[0]?.main || "", 
        icon: data.weather?.[0]?.icon || "",
        tempC: Number(celsius.toFixed(1)),
        tempF: Number(fahrenheit.toFixed(1)),
      };
      setWeather(weatherObj);


      // Save last searched city and unit in local storage
      localStorage.setItem("lastCity", q);
      localStorage.setItem("unit", targetUnit);
    } catch (err) {
      setError(err.message || "An error occurred");
    } finally {
      setLoading(false);
    }
  }

  const handleSearch = (q) => {
    setCity(q);
    fetchWeather(q);
  };

  const handleToggleUnit = () => {
    const next = unit === "C" ? "F" : "C";
    setUnit(next);
    localStorage.setItem("unit", next);
  };
  return (
    <div className="app">
      <Navbar />

      <main className="main">
        <SearchBar onSearch={handleSearch} defaultValue={city} />

        {weather && !loading &&  <div className="controls">
          <button className="unit-btn" onClick={handleToggleUnit}>
            Show in °{unit === "C" ? "F" : "C"}
          </button>
        </div>}

        {loading && (<div className="loader-spinner">
    <div className="spinner"></div>
  </div>)}

        {error && <div className="error">{error}</div>}

        {weather && !loading && <DisplayCard weather={weather} unit={unit} />}

        {!weather && !loading && !error && (
          <div className="hint">
            Search for a city to view its current weather.
          </div>
        )}
      </main>

      
    </div>
  );
}
