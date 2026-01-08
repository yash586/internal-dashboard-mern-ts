//express app setup
import express, { Application } from "express";
import cors from "cors";
import authRoutes from "../src/routes/auth.routes";

const app: Application = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);

export default app;
