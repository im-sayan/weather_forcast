import { Sequelize } from "sequelize";
import dotenv from "dotenv";

dotenv.config();

const database = process.env.DB_NAME ?? "";
const username = process.env.DB_USER ?? "";
const password = process.env.DB_PASSWORD ?? "";
const host = process.env.DB_HOST ?? "localhost";

export const sequelize = new Sequelize(database, username, password, {
    host,
    dialect: "mysql",
    logging: true,
});
