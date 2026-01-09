import axios from "axios";
import dotenv from "dotenv";

dotenv.config();    
const API_KEY = process.env.API_KEY ;
const BASE_URL = process.env.BASE_URL ;

export const fetchCurrentWeather = async (city: string) => {
    try {
        console.log(city,"city>>");
        
        const url = `${BASE_URL}/current.json?key=${API_KEY}&q=${city}&aqi=no`;
        const response = await axios.get(url);
        
        return response.data;
    } catch (error) {
        console.error("Error fetching current weather:", error);
        throw error;
    }
};

export const fetchForecastWeather = async (city: string, days: number) => {
    try {
        const url = `${BASE_URL}/forecast.json?key=${API_KEY}&q=${city}&days=${days}&aqi=no&alerts=no`;
        const response = await axios.get(url);
        const temps = response.data.forecast.forecastday.flatMap((day: any) => day.hour.map((hour: any) => hour.temp_c));
        const warnings = response.data.forecast.forecastday.flatMap((day: any) => day.hour.map((hour: any) => hour.condition.text));
        return {
            city: response.data.location.name,
            minTemp : Math.min(...temps),
            maxTemp : Math.max(...temps),
            warnings: Array.from(new Set(warnings))
        }
    } catch (error) {
        console.error("Error fetching forecast weather:", error);
        throw error;
    }
}