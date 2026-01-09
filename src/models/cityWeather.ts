import { DataType, DataTypes, Model } from "sequelize";
import { sequelize } from "../config/db";

export class CityWeather extends Model {
    public id!: number;
    public cityName!: string;
    public temperature!: number;
    public createdAt!: Date;
    public updatedAt!: Date;
}

CityWeather.init(
    {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
        },
        cityName: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true,
        },
        temperature: {
            type: DataTypes.FLOAT,
            allowNull: false,
        },
    },
    {
        sequelize,
        modelName: "city_weather",
    }
);