import { useSelector } from "react-redux";
const Weather = () => {
  const weather = useSelector((state) => state.weatherInfo);
  const message = useSelector((state) => state.message);

  if (!weather || !weather.city) {
    return <p className="infoWeath">{message}</p>;
  } else {
    return (
      <div className="infoWeath">
        <p>Country: {weather.country}</p>
        <p>City: {weather.city}</p>
        <p>Temperature: {weather.temperature.toFixed(1)} °C</p>
        <p>Pressure: {weather.pressure} hPa</p>
        <p>Sunset: {new Date(weather.sunset * 1000).toLocaleTimeString()}</p>
      </div>
    );
  }
};

export default Weather;
