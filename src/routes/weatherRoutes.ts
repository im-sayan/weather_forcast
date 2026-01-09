import { Router  } from "express";
import { getCityAnalytics, posiCitiesAnalytics } from "../controllers/weatherController";

const router = Router();

router.get('/analytics/city/:name', getCityAnalytics); // Get analytics for a specific city
router.post('/analytics/cities', posiCitiesAnalytics); // Get analytics for multiple cities

export default router;