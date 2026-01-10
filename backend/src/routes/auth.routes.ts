import { Router } from "express";
import {
  signup,
  getUser,
  deleteUser,
  login,
} from "../controllers/auth.controller";

const router = Router();
router.post("/signup", signup);
router.get("/user/:id", getUser);
router.delete("/user/:id", deleteUser);
router.post("/login", login);

export default router;
