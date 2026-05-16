import Form from "./Form";
import Weather from "./Weather";
import { useState } from 'react';
import { VITE_BASE_URL as url, VITE_API_KEY as key } from '../utils/constant.js.env';




const Data = () => {


const [weatherInfo, setWeatherInfo] = useState({});
const [message, setMessage] = useState('Enter a city to get the weather information.');

const getWeatherInfo = (city) => {
    fetch(`${url}/data/2.5/weather?q=${city}&appid=${key}&units=metric`)
            .then(response => response.json())
            .then(data => {
                console.log(data);
                setWeatherInfo({
                    country: data.sys.country,
                    city: data.name,
                    temperature: data.main.temp,
                    pressure: data.main.pressure,
                    sunset: data.sys.sunset,
                });
            }) .catch(error => {
                setMessage('Enter a valid city name to get the weather information.');
                
            });
}

    return ( 
        <div>
            <Form getWeather={getWeatherInfo}/>
            <Weather weather={weatherInfo} message={message}/>
        </div>
     );
}
 
export default Data;