import { Router } from "express";
import { signup, getUser, deleteUser } from "../controllers/auth.controller";
const router = Router();
router.post("/signup", signup);
router.get("/user/:id", getUser);
router.delete("/user/:id", deleteUser);
export default router;
