import { createStore } from "redux";
import { weatherReducer } from "../reducer/weatherReducer";
import { applyMiddleware } from "redux";
import { logger } from "redux-logger";
import { thunk } from "redux-thunk";

const initialState = {
    weatherInfo: {},
    message: "Enter a city to get the weather information.",
};

export const store = createStore(weatherReducer, initialState, applyMiddleware(logger, thunk));