

// // server.js
// import express from "express";
// import cors from "cors";
// import dotenv from "dotenv";
// import http from "http";
// import { Server } from "socket.io";
// import { PrismaClient } from "@prisma/client";
// import multer from "multer";
// import path from "path";
// import deliveryAuthRoutes from "./routes/deliveryAuthRoutes.js";


// import authRoutes from "./routes/authRoutes.js";
// import notificationRoutes from "./routes/notificationRoutes.js";
// import requestRoutes from "./routes/requestRoutes.js";

// dotenv.config();

// const app = express();
// app.use(cors());
// app.use(express.json());

// const prisma = new PrismaClient();
// const server = http.createServer(app);
//  app.use("/api/delivery-auth", deliveryAuthRoutes);

// /* ================= MULTER SETUP ================= */
// const storage = multer.diskStorage({
//   destination: (req, file, cb) => {
//     cb(null, "uploads/");
//   },
//   filename: (req, file, cb) => {
//     const uniqueName = Date.now() + "-" + file.originalname;
//     cb(null, uniqueName);
//   },
// });

// const upload = multer({ storage });

// /* Serve uploaded files */
// app.use("/uploads", express.static("uploads"));

// /* Upload API */
// app.post("/api/upload", upload.single("file"), (req, res) => {
//   try {
//     res.json({
//       url: `http://localhost:5001/uploads/${req.file.filename}`,
//     });
//   } catch (err) {
//     console.error("Upload error:", err);
//     res.status(500).json({ message: "File upload failed" });
//   }
// });

// /* ================= SOCKET.IO ================= */
// const io = new Server(server, {
//   cors: {
//     origin: "http://localhost:5173",
//     methods: ["GET", "POST", "PUT", "DELETE"],
//   },
// });

// io.on("connection", (socket) => {
//   console.log("🔌 User connected:", socket.id);

//   socket.on("joinRoom", (requestId) => {
//     const roomId = parseInt(requestId);
//     socket.join(roomId.toString());
//     console.log(`User joined room: ${roomId}`);
//   });

//   socket.on("sendMessage", async (data) => {
//     try {
//       const { content, requestId, senderId, fileUrl } = data;

//       if (!senderId) {
//         console.error("Socket message error: senderId is missing!");
//         return;
//       }

//       const message = await prisma.message.create({
//         data: {
//           content,
//           fileUrl, // ✅ NEW FIELD
//           requestId: parseInt(requestId),
//           senderId: parseInt(senderId),
//         },
//       });

//       io.to(requestId.toString()).emit("receiveMessage", message);
//     } catch (err) {
//       console.error("Socket message error:", err);
//     }
//   });

//   socket.on("markSeen", async ({ requestId, userId }) => {
//   try {
//     await prisma.message.updateMany({
//       where: {
//         requestId: parseInt(requestId),
//         senderId: { not: parseInt(userId) },
//       },
//       data: { seen: true },
//     });

//     io.to(requestId.toString()).emit("messagesSeen", { userId });
//   } catch (err) {
//     console.error("Seen error:", err);
//   }
// });

//   socket.on("disconnect", () => {
//     console.log("❌ User disconnected:", socket.id);
//   });
// });


// /* ================= ROUTES ================= */
// app.use("/api/auth", authRoutes);
// app.use("/api/notifications", notificationRoutes);
// app.use("/api/requests", requestRoutes);

// /* ================= HEALTH ================= */
// app.get("/health", (req, res) => res.json({ status: "OK" }));

// /* ================= SERVER ================= */
// const PORT = process.env.PORT || 5001;
// server.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));


// // server.js
// import express from "express";
// import cors from "cors";
// import dotenv from "dotenv";
// import http from "http";
// import { PrismaClient } from "@prisma/client";

// import authRoutes from "./routes/authRoutes.js";
// import notificationRoutes from "./routes/notificationRoutes.js";
// import requestRoutes from "./routes/requestRoutes.js";
// import deliveryAuthRoutes from "./routes/deliveryAuthRoutes.js";

// import { initSocket } from "./socket/socket.js";

// dotenv.config();

// const app = express();
// app.use(cors());
// app.use(express.json());

// const prisma = new PrismaClient();

// /* ================= ROUTES ================= */
// app.use("/api/auth", authRoutes);
// app.use("/api/notifications", notificationRoutes);
// app.use("/api/requests", requestRoutes);
// app.use("/api/delivery-auth", deliveryAuthRoutes);

// /* ================= HEALTH ================= */
// app.get("/health", (req, res) => {
//   res.json({ status: "OK" });
// });

// /* ================= SERVER ================= */
// const server = http.createServer(app);

// /* ================= SOCKET INIT ================= */
// initSocket(server, prisma);

// const PORT = process.env.PORT || 5001;
// server.listen(PORT, () =>
//   console.log(`🚀 Server running on port ${PORT}`)
// );



import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import http from "http";
import { PrismaClient } from "@prisma/client";

import authRoutes from "./routes/authRoutes.js";
import notificationRoutes from "./routes/notificationRoutes.js";
import requestRoutes from "./routes/requestRoutes.js";
import deliveryAuthRoutes from "./routes/deliveryAuthRoutes.js";

import { initSocket } from "./socket/socket.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const prisma = new PrismaClient();

/* ROUTES */
app.use("/api/auth", authRoutes);
app.use("/api/notifications", notificationRoutes);
app.use("/api/requests", requestRoutes);
app.use("/api/delivery-auth", deliveryAuthRoutes);

app.get("/health", (req, res) => {
  res.json({ status: "OK" });
});

const server = http.createServer(app);

/* SOCKET INIT */
initSocket(server, prisma);

const PORT = process.env.PORT || 5001;
server.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});