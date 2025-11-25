// backend/server.js
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";
import connectDB from "./config/database.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

connectDB();

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

// ⬇️ allow larger JSON bodies (for base64 images)
app.use(
  express.json({
    limit: "10mb",
  })
);

app.use(
  express.urlencoded({
    extended: true,
    limit: "10mb",
  })
);

app.use(cookieParser());

// ----- ROUTES -----
import userRoutes from "./routes/user/userRoutes.js";
import authRoutes from "./routes/auth/authRoutes.js";
import listingRoutes from "./routes/listing/listingRoutes.js";

app.use("/api/auth", authRoutes);
app.use("/api", userRoutes);
app.use("/api/listings", listingRoutes);

app.get("/", (req, res) => {
  res.json({ message: "ThaparKart backend running" });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
