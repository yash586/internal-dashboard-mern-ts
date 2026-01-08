import { Router } from "express";
import { signup, getUser } from "../controllers/auth.controller";
const router = Router();
router.post("/signup", signup);
router.get("/user/:id", getUser);
export default router;
