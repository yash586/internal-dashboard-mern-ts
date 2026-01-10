"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const app_1 = __importDefault(require("./app"));
const database_1 = require("./config/database");
const PORT = process.env.PORT || 5000;
const startServer = async () => {
    try {
        await database_1.sequelize.authenticate();
        console.log("MySql Connected");
        await database_1.sequelize.sync();
        app_1.default.listen(PORT, () => {
            console.log(`Server running on Port ${PORT}`);
        });
    }
    catch (error) {
        console.log("DB connection Failed", error);
    }
};
startServer();
//# sourceMappingURL=server.js.map