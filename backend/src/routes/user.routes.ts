import { Router } from "express";
import { authenticate } from "../middleware/auth.middleware";
import { User } from "../models/User";

const router = Router();
router.get("/profile", authenticate, async (req, res) => {
  const userId = req.user?.userId;

  const user = await User.findByPk(userId, {
    attributes: ["id", "name", "email"],
  });
  res.json(user);
});

export default router;
