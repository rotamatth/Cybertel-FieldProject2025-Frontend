import { PinPointInfo } from '@/components/PinPoint.vue';
import { fetchWeatherApi } from 'openmeteo';

/**
 * List of weather variables for a full detailed forecast.
 */
const currentFull = [
  "temperature_2m",
  "relative_humidity_2m",
  "apparent_temperature",
  "is_day",
  "wind_speed_10m",
  "wind_direction_10m",
  "wind_gusts_10m",
  "precipitation",
  "rain",
  "showers",
  "snowfall",
  "weather_code",
  "cloud_cover",
  "pressure_msl",
  "surface_pressure"
];

/**
 * List of weather variables for a simplified forecast.
 */
const currentSimple = [
  "temperature_2m",
  "is_day",
  "wind_direction_10m",
  "precipitation",
  "rain",
  "showers",
  "snowfall",
  "cloud_cover",
  "wind_speed_10m"
];

/**
 * Creates the parameter object for Open-Meteo API requests.
 * 
 * @param {PinPointInfo} pinPoint - The geographic point for which to fetch weather.
 * @param {string[]} current - Array of requested weather variables.
 * @returns {object} The parameters object for the API request.
 */
export function createParams(pinPoint: PinPointInfo, current: Array<String>): {}{
    const params = {
        latitude: pinPoint.latitude,
        longitude: pinPoint.longitude,
        current: current
    }

    return params
}

/**
 * Fetches a simplified current weather forecast for a given pin point.
 * 
 * Uses the `currentSimple` variable list for the API request.
 * Converts API timestamps to local time using `utcOffsetSeconds`.
 * 
 * @param {PinPointInfo} pinPoint - The geographic point for which to fetch weather.
 * @returns {Promise<object>} An object containing the simplified current weather data.
 */
export async function getSimpleMeteo(pinPoint: PinPointInfo): Promise<object>{
    const url = "https://api.open-meteo.com/v1/forecast";
    const responses = await fetchWeatherApi(url, createParams(pinPoint, currentSimple));
    const response = responses[0];
    const utcOffsetSeconds = response.utcOffsetSeconds();

    const current = response.current()!;

    const weatherData = {
        current: {
            time: new Date((Number(current.time()) + utcOffsetSeconds) * 1000),
            temperature_2m: current.variables(0)!.value(),
            is_day: current.variables(1)!.value(),
            wind_direction_10m: current.variables(2)!.value(),
            precipitation: current.variables(3)!.value(),
            rain: current.variables(4)!.value(),
            showers: current.variables(5)!.value(),
            snowfall: current.variables(6)!.value(),
            cloud_cover: current.variables(7)!.value(),
            wind_speed_10m: current.variables(8)!.value(),
        },
    };

    return weatherData
}

/**
 * Fetches a detailed current weather forecast for a given pin point.
 * 
 * Uses the `currentFull` variable list for the API request.
 * Converts API timestamps to local time using `utcOffsetSeconds`.
 * 
 * @param {PinPointInfo} pinPoint - The geographic point for which to fetch weather.
 * @returns {Promise<object>} An object containing the detailed current weather data.
 */
export async function getMeteoInfo(pinPoint: PinPointInfo): Promise<object>{
    const url = "https://api.open-meteo.com/v1/forecast";
    const responses = await fetchWeatherApi(url, createParams(pinPoint, currentFull));
    const response = responses[0];
    const utcOffsetSeconds = response.utcOffsetSeconds();

    const current = response.current()!;

    const weatherData = {
        current: {
            time: new Date((Number(current.time()) + utcOffsetSeconds) * 1000),
            temperature_2m: current.variables(0)!.value(),
            relative_humidity_2m: current.variables(1)!.value(),
            apparent_temperature: current.variables(2)!.value(),
            is_day: current.variables(3)!.value(),
            wind_speed_10m: current.variables(4)!.value(),
            wind_direction_10m: current.variables(5)!.value(),
            wind_gusts_10m: current.variables(6)!.value(),
            precipitation: current.variables(7)!.value(),
            rain: current.variables(8)!.value(),
            showers: current.variables(9)!.value(),
            snowfall: current.variables(10)!.value(),
            weather_code: current.variables(11)!.value(),
            cloud_cover: current.variables(12)!.value(),
            pressure_msl: current.variables(13)!.value(),
            surface_pressure: current.variables(14)!.value(),
        },
    };

    return weatherData
}