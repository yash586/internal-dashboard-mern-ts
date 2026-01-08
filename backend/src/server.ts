import dotenv from "dotenv";
dotenv.config();
import app from "./app";
import { sequelize } from "./config/database";

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await sequelize.authenticate();
    console.log("MySql Connected");
    await sequelize.sync();
    app.listen(PORT, () => {
      console.log(`Server running on Port ${PORT}`);
    });
  } catch (error) {
    console.log("DB connection Failed", error);
  }
};
startServer();
