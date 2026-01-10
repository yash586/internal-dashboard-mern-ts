"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteUser = exports.signup = exports.getUser = void 0;
exports.login = login;
const User_1 = require("../models/User");
const bcrypt_1 = __importDefault(require("bcrypt"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const signup = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ message: "Missing Fields" });
        }
        const userExists = await User_1.User.findOne({ where: { email } });
        if (userExists) {
            return res.status(409).json({ message: "User: already Exists" });
        }
        const hashPassword = await bcrypt_1.default.hash(password, 10);
        const creatUser = await User_1.User.create({
            name,
            email,
            password: hashPassword,
        });
        res.status(201).json({
            id: creatUser.id,
            email: creatUser.email,
        });
    }
    catch (error) {
        res.status(501).json({ message: "Signup Failed" });
    }
};
exports.signup = signup;
const getUser = async (req, res) => {
    try {
        const id = req.params.id;
        if (!id) {
            return res.status(400).json({ message: "Missing Fields" });
        }
        const findUser = await User_1.User.findByPk(id);
        if (findUser) {
            return res
                .status(200)
                .json({ name: findUser.name, email: findUser.email });
        }
        else {
            return res.status(409).json({ message: "User Not found" });
        }
    }
    catch (error) {
        res.status(501).json({ message: "Error" });
    }
};
exports.getUser = getUser;
const deleteUser = async (req, res) => {
    try {
        const id = req.params.id;
        if (!id) {
            return res.status(400).json({ message: "Missing Fields" });
        }
        const deleteUser = await User_1.User.findByPk(id);
        if (!deleteUser) {
            return res.status(404).json({ message: "User Not Found" });
        }
        await deleteUser.destroy();
        return res.status(200).json({ message: "User deleted Successfully" });
    }
    catch (error) {
        return res.status(500).json({ message: "Server Error" });
    }
};
exports.deleteUser = deleteUser;
async function login(req, res) {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ message: "Missing Credentials " });
        }
        const user = await User_1.User.findOne({ where: { email } });
        if (!user) {
            return res.status(401).json({ message: "Invalid Credentials" });
        }
        const isMatch = await bcrypt_1.default.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({ message: "Invalid Credentials" });
        }
        if (!process.env.JWT_SECRET)
            throw new Error("JWT_SECRET missing");
        const secret = process.env.JWT_SECRET;
        const expiresIn = process.env.JWT_EXPIRES_IN ?? "1d";
        const token = jsonwebtoken_1.default.sign({ userId: user.id }, secret, {
            expiresIn,
        });
        return res.status(200).json({ token });
    }
    catch (error) {
        return res.status(500).json({ message: "Login Failed" });
    }
}
//# sourceMappingURL=auth.controller.js.map