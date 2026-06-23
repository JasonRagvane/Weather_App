export const SET_WEATHER = 'SET_WEATHER';
export const SET_MESSAGE = 'SET_MESSAGE';
import { BASE_URL as url, API_KEY as key } from '../utils/constant';

export const setWeather = (weather) => {
    return {
        type: SET_WEATHER,
        payload: weather
    }
}

export const setMessage = (message) => {
    return {
        type: SET_MESSAGE,
        payload: message
    }
}

export const fetchWeather = (city) => async (dispatch) => {

    try {
        const response = await fetch(`${url}/data/2.5/weather?q=${city}&appid=${key}&units=metric`);
        const data = await response.json();
        dispatch(setWeather({
            country: data.sys.country,
            city: data.name,
            temperature: data.main.temp,
            pressure: data.main.pressure,
            sunset: data.sys.sunset,
        }))
        dispatch(setMessage(''));
    }
    catch (error) {
        dispatch(setWeather({}));
        dispatch(setMessage('Enter a valid city name to get the weather information.'));
    }
}

// export const fetchWeather = (city) => (dispatch) => {
//     fetch(`${url}/data/2.5/weather?q=${city}&appid=${key}&units=metric`)
//         .then(response => response.json())
//         .then(data => {
//             console.log(data);
//             dispatch(setWeather({
//                 country: data.sys.country,
//                 city: data.name,
//                 temperature: data.main.temp,
//                 pressure: data.main.pressure,
//                 sunset: data.sys.sunset,
//             }))
//             dispatch(setMessage(''));
//         }).catch(error => {
//             dispatch(setWeather({}));
//             dispatch(setMessage('Enter a valid city name to get the weather information.'));

//         });
// }