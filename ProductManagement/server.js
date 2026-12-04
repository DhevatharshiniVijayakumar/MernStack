import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

// Import product routes
import productRoutes from "./routes/productRoutes.js";

// Load environment variables
dotenv.config();

const app = express();

const PORT = process.env.PORT || 5001;

// ========================================
// MIDDLEWARE
// ========================================

app.use(cors());

app.use(express.json());

app.use(express.urlencoded({ extended: true }));

// ========================================
// TEST ROUTE
// ========================================

app.get("/", (req, res) => {
    res.status(200).json({
        message: "Product Management API is running"
    });
});

// ========================================
// PRODUCT ROUTES
// ========================================

app.use("/api/products", productRoutes);

// ========================================
// ERROR HANDLING MIDDLEWARE
// ========================================

app.use((err, req, res, next) => {
    console.error("Error:", err);

    res.status(err.status || 500).json({
        message: err.message || "Internal Server Error"
    });
});

// ========================================
// CONNECT TO MONGODB AND START SERVER
// ========================================

const startServer = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URL);

        console.log("MongoDB Connected Successfully!");

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
            console.log(`API: http://localhost:${PORT}`);
        });

    } catch (error) {
        console.error("MongoDB Connection Failed:", error.message);
        process.exit(1);
    }
};

startServer();