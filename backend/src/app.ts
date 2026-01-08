//express app setup
import express, { Application } from "express";
import cors from "cors";

const app: Application = express();

app.use(cors());
app.use(express.json());

app.get("/health", (req, res) => {
  const email = req.body.email;
  res.json({ email });
});

export default app;
