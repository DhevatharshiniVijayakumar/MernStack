import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import dotenv from "dotenv";
import helmet from "helmet";
import dns from "node:dns";
import adminRoutes from "./routes/adminRoute.js";

dotenv.config();

const PORT = process.env.PORT || 5001;

const app = express();

// Middleware
app.use(helmet());

app.use(cors({
    origin: "http://localhost:5173"
}));

app.use(express.json());

// Routes
app.use("/api/admins", adminRoutes);

mongoose.set("sanitizeFilter", true);

// MongoDB Connection and Server Start
const startServer = async () => {
    try {
        dns.setServers(["8.8.8.8", "8.8.4.4"]);
        await mongoose.connect(process.env.MONGODB_URL);

        console.log("MongoDB Atlas Connected");

        app.listen(PORT, () => {
            console.log(`Server running on http://localhost:${PORT}`);
        });

    } catch (error) {
        console.error("MongoDB connection failed:", error);
        process.exit(1);
    }
};

startServer();