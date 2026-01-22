import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import http from "http";
import { Server } from "socket.io";

import { connectDB } from "./lib/db.js";
import userRoute from "./routes/userRoutes.js";
import messageRouter from "./routes/messageRoutes.js";


dotenv.config();

const app = express();
const server = http.createServer(app);

// ================= Socket.io =================
export const io = new Server(server, {
  cors: {
    origin: "*",
  },
});

// Store online users
export const userSoketMap = {}; // userId : socketId

io.on("connection", (socket) => {
  const userId = socket.handshake.query.userId;

  console.log("User connected:", userId);

  if (userId) {
    userSoketMap[userId] = socket.id;
  }

  io.emit("getOnlineUsers", Object.keys(userSoketMap));

  socket.on("disconnect", () => {
    console.log("User disconnected:", userId);
    delete userSoketMap[userId];
    io.emit("getOnlineUsers", Object.keys(userSoketMap));
  });
});

// ================= Middleware =================
app.use(express.json({ limit: "4mb" }));
app.use(cors({
  origin: process.env.FRONTEND_URL || "http://localhost:5173",
  credentials: true,
}));

// ================= Routes =================
app.use("/api/status", (req, res) =>
  res.send("Server is running...")
);

app.use("/api/auth", userRoute);
app.use("/api/messages", messageRouter);

app.get("/", (req, res) => {
  res.send("<h1>Hello World!</h1>");
});

// ================= Start Server =================
const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await connectDB();
    server.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error);
  }
};

startServer();
