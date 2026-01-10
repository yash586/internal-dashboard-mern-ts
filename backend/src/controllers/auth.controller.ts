import { type Request, type Response } from "express";
import { User } from "../models/User";
import bcrypt from "bcrypt";
import jwt, { SignOptions } from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

const signup = async (req: Request, res: Response) => {
  try {
    const { name, email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: "Missing Fields" });
    }
    const userExists = await User.findOne({ where: { email } });
    if (userExists) {
      return res.status(409).json({ message: "User: already Exists" });
    }
    const hashPassword = await bcrypt.hash(password, 10);
    const creatUser = await User.create({
      name,
      email,
      password: hashPassword,
    });

    res.status(201).json({
      id: creatUser.id,
      email: creatUser.email,
    });
  } catch (error) {
    res.status(501).json({ message: "Signup Failed" });
  }
};

const getUser = async (req: Request, res: Response) => {
  try {
    const id = req.params.id;
    if (!id) {
      return res.status(400).json({ message: "Missing Fields" });
    }
    const findUser = await User.findByPk(id);
    if (findUser) {
      return res
        .status(200)
        .json({ name: findUser.name, email: findUser.email });
    } else {
      return res.status(409).json({ message: "User Not found" });
    }
  } catch (error) {
    res.status(501).json({ message: "Error" });
  }
};

const deleteUser = async (req: Request, res: Response) => {
  try {
    const id = req.params.id;
    if (!id) {
      return res.status(400).json({ message: "Missing Fields" });
    }
    const deleteUser = await User.findByPk(id);
    if (!deleteUser) {
      return res.status(404).json({ message: "User Not Found" });
    }
    await deleteUser.destroy();

    return res.status(200).json({ message: "User deleted Successfully" });
  } catch (error) {
    return res.status(500).json({ message: "Server Error" });
  }
};

async function login(req: Request, res: Response) {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: "Missing Credentials " });
    }
    const user = await User.findOne({ where: { email } });
    if (!user) {
      return res.status(401).json({ message: "Invalid Credentials" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid Credentials" });
    }

    if (!process.env.JWT_SECRET) throw new Error("JWT_SECRET missing");
    const secret = process.env.JWT_SECRET;

    const expiresIn = process.env.JWT_EXPIRES_IN ?? "1d";

    const token = jwt.sign({ userId: user.id }, secret, {
      expiresIn,
    } as SignOptions);

    return res.status(200).json({ token });
  } catch (error) {
    return res.status(500).json({ message: "Login Failed" });
  }
}

export { getUser, signup, deleteUser, login };
