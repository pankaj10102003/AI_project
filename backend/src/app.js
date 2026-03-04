import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth.routes.js";
import websiteRoutes from "./routes/website.routes.js";

const app = express();

app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));
app.use(express.json());

app.use("/api/auth", authRoutes);

app.use("/api/website", websiteRoutes);

app.get("/", (req, res) => {
  res.send("Backend API running");
});

export default app;
