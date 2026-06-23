import { useDispatch } from "react-redux";
import { fetchWeather } from "../actions/weatherActions";
import { useState } from "react";

const Form = () => {
  const dispatch = useDispatch();
  const [city, setCity] = useState("");
  const handleClickSubmit = (e) => {
    e.preventDefault(); // Prevent the default form submission behavior
    dispatch(fetchWeather(city));
    setCity("");
  };

  return (
    <form onSubmit={handleClickSubmit}>
      <input
        type="text"
        placeholder="Enter city name"
        value={city}
        onChange={(e) => setCity(e.target.value.trim())}
      />
      <button type="submit">Get Weather</button>
    </form>
  );
};

export default Form;
