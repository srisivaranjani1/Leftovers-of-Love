// import express from "express";
// import cors from "cors";
// import dotenv from "dotenv";

// import authRoutes from "./routes/authRoutes.js";

// dotenv.config();

// const app = express();

// app.use("*",cors());

// app.use(express.json());

// app.use("/api/auth", authRoutes);

// app.get("/", (req, res) => res.send("Server is running"));

// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => console.log(`Server running on port ${PORT}`));



import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import authRoutes from "./routes/authRoutes.js";

dotenv.config();

const app = express();

/* ✅ CORS — THIS IS ENOUGH */
app.use(
  cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

/* Body parser */
app.use(express.json());

/* Routes */
app.use("/api/auth", authRoutes);

/* Health check */
app.get("/health", (req, res) => {
  res.json({ status: "OK" });
});

import requestRoutes from "./routes/requestRoutes.js";
app.use("/api/requests", requestRoutes);

const PORT = 5001;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
