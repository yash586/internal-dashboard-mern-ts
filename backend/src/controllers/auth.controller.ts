import { Request, Response } from "express";
import { User } from "../models/User";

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
    const creatUser = await User.create({ name, email, password });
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

export { getUser, signup };
