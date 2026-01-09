import express = require("express");
import bodyParser = require("body-parser");
import weatherRoutes from "./routes/weatherRoutes";

const app = express();
app.use(express.json());

app.use('/weather', weatherRoutes);

export default app;