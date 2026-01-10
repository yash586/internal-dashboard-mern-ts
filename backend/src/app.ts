//express app setup
import express, { type Application } from "express";
import cors from "cors";
import authRoutes from "../src/routes/auth.routes";
import userRoutes from "./routes/user.routes";

const app: Application = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);

export default app;
