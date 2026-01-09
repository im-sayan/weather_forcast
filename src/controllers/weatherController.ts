import { Request, Response } from "express";
import { getAnalyticsForCity, getAnalyticsForcities} from "../services/weathereServices";

export const posiCitiesAnalytics = async (req: Request, res: Response) => {
    try {
        const { cities } = req.body;
        if(!cities || !Array.isArray(cities)) {
            return res.status(400).json({ error: "Invalid input. 'cities' should be an array." });
        }
        const data = await getAnalyticsForcities(cities, 35);
        res.json(data);
    } catch (error) {
        res.status(500).json({ error: "Internal Server Error" });
    }
}


export const getCityAnalytics = async (req: Request, res: Response) => {
    try {
        const city = req.params.name;
        if(!city) {
            return res.status(400).json({ error: "City name is required." });
        }
        const data = await getAnalyticsForCity(city);
        res.json(data);
    } catch (error) {
        res.status(500).json({ error: "Internal Server Error" });
    }
}