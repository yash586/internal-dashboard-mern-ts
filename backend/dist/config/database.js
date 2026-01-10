"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sequelize = void 0;
const sequelize_typescript_1 = require("sequelize-typescript");
const User_1 = require("../models/User");
const host = process.env.DB_HOST ?? "localhost";
const username = process.env.DB_USER ?? "root";
const password = process.env.DB_PASSWORD ?? "";
const database = process.env.DB_NAME ?? "test";
const port = process.env.DB_PORT ? Number(process.env.DB_PORT) : 3306;
exports.sequelize = new sequelize_typescript_1.Sequelize({
    dialect: "mysql",
    host,
    username,
    password,
    database,
    port,
    models: [User_1.User],
    logging: false,
});
//# sourceMappingURL=database.js.map