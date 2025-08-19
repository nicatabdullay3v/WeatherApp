import React, { useEffect, useRef, useState } from "react";
import "./WeatherContainer.scss";
import { FiWind, FiDroplet, FiSearch } from "react-icons/fi";
import axios from "axios";

const WeatherContainer = () => {
  const [weather, setWeather] = useState();
  const [cityName, setCityName] = useState("Baku");
  const inputValue = useRef(null);

  useEffect(() => {
    const fetchWeather = async () => {
      const weatherResponse = await axios(
        `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=39b17ab90c8b0de02d6d084f914db9d3&units=metric`
      );

      setWeather(weatherResponse.data);
    };

    fetchWeather();
  }, [cityName]);
  const handleSearch = () => {
    setCityName(inputValue.current.value);
  };
  const handleKeyPress = (event) => {
    if (event.key === "Enter") {
      handleSearch();
    }
  };
  return (
    <>
      {weather && (
        <section id="weather-container">
          <div className="weather-app">
            <div className="title_input">
              <h1>Weather App</h1>
              <div className="input">
                <input
                  onKeyPress={handleKeyPress}
                  ref={inputValue}
                  placeholder="search..."
                  type="text"
                />
                <FiSearch className="search_icon" onClick={handleSearch} />
              </div>
            </div>
            <div className="weather_app_country_name_time">
              <p>{weather.name}</p>
            </div>
            <div className="temperature_name">
              <p className="temperature">{weather.main.temp.toFixed(0)}°C</p>
              <p className="name">{weather.weather[0].main}</p>
            </div>
            <div className="weather_image_information">
              <div className="weather_information">
                <div className="wind_speed info">
                  <FiWind />
                  {(weather.wind.speed * 3.6).toFixed(0)} km/h
                </div>
                <div className="wet_percent info">
                  <FiDroplet />
                  {weather.main.humidity}%
                </div>
              </div>
              <div className="weather_image">
                <img
                  src="https://mdbcdn.b-cdn.net/img/Photos/new-templates/bootstrap-weather/ilu1.webp"
                  alt="weather image"
                />
              </div>
            </div>
          </div>
        </section>
      )}
    </>
  );
};

export default WeatherContainer;
