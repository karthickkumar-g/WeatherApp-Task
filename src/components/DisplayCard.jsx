import React, { useState } from "react";
import { WiDaySunny, WiCloud, WiRain, WiSnow, WiThunderstorm, WiFog } from "react-icons/wi";
import { FaLocationDot } from "react-icons/fa6";


// Icons for different weather conditions
const weatherIcons = {
  Clear: <WiDaySunny size={100} color="#FFD700" />,
  Clouds: <WiCloud size={100} color="#ECEFF1" />,
  Rain: <WiRain size={100} color="#4FC3F7" />,
  Drizzle: <WiRain size={100} color="#81D4FA" />,
  Thunderstorm: <WiThunderstorm size={100} color="#9575CD" />,
  Snow: <WiSnow size={100} color="#B3E5FC" />,
  Mist: <WiFog size={100} color="#6c7477ff" />,
};

const DisplayCard = ({ weather, unit = "C" }) => {
  // const [iconLoaded, setIconLoaded] = useState(false);
  const temp = unit === "C" ? weather.tempC : weather.tempF;
  const main = weather.main || "Clear";

  // Gradient background based on weather condition
  const gradientMap = {
    Clear: "linear-gradient(135deg, #FFD54F, #FFB300)",
    Clouds: "linear-gradient(135deg, #90A4AE, #CFD8DC)",
    Rain: "linear-gradient(135deg, #4FC3F7, #0288D1)",
    Drizzle: "linear-gradient(135deg, #81D4FA, #4FC3F7)",
    Thunderstorm: "linear-gradient(135deg, #9575CD, #512DA8)",
    Snow: "linear-gradient(135deg, #B3E5FC, #E1F5FE)",
    Mist: "linear-gradient(135deg, #B0BEC5, #ECEFF1)",
  };

  
  const bg = gradientMap[main] || gradientMap.Clear;

  return (
    <div className="glass-card enhanced-card" style={{ background: bg }}>
      <div className="card-top">
        <h2 className="city">
          <FaLocationDot className="location-icon" />
          {weather.city}
        </h2>
        
      </div>

      <div className="icon-center fade-in">
        {weatherIcons[main] || weatherIcons.Clear}
      </div>
<div className="temp">
          {temp}°{unit}
        </div>
      <div className="desc-center">{weather.description}</div>
    </div>
  );
};

export default DisplayCard;
