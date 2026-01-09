import { fetchCurrentWeather, fetchForecastWeather } from "../utils/apiClient";
import { CityWeather } from "../models/cityWeather";

interface Weatherdata {
    cityName: string;
    temperature: number;
}

export const saveCityWeather = async (city: string): Promise<Weatherdata> => {
    const weather = await fetchCurrentWeather(city);

    
    const data = {
        cityName: weather.location.name,
        temperature: weather.current.temp_c
    };
    const existingWeather = await CityWeather.findOne({ where: { cityName: data.cityName } });

    
    if (existingWeather) {
        await existingWeather.update(data);
        return existingWeather;
    }else {
        await CityWeather.create(data);
    }
    //await CityWeather.upsert(weather);
    return weather;
};

export const getAnalyticsForcities = async (cities: string[], threshold: 35) => {
    const results = await Promise.all(cities.map(saveCityWeather));
     
    const temperature = results.map(r => r.temperature);
    const avgTemp = temperature.reduce((a, b) => a + b, 0) / temperature.length;
    const hihestTemparature = results.reduce((prev, curr) => curr.temperature > prev.temperature ? curr : prev);
    const lowestTemparature = results.reduce((prev, curr) => curr.temperature < prev.temperature ? curr : prev);
    const hotCities = results.filter(r => r.temperature > threshold).map(r => r.cityName);

    return {    
        avgTemp,
        hihestTemparature,
        lowestTemparature,
        hotCities
    };
}

export const getAnalyticsForCity = async (city: string) => {
    const current = await fetchCurrentWeather(city);
    const forecast = await fetchForecastWeather(city, 5);
    return { current, forecast };
};

