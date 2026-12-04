import express from "express";
import mongoose from "mongoose";
import Admin from "../model/Admin.js";

const router = express.Router();

// Validate Admin ID
function validateAdminId(req, res, next) {
    if (!mongoose.isValidObjectId(req.params.id)) {
        return res.status(400).json({
            message: "Invalid Admin ID"
        });
    }
    next();
}

// POST - Create Admin
router.post("/", async (req, res, next) => {
    try {
        const { name, email, password } = req.body;

        const admin = await Admin.create({
            name,
            email,
            password
        });

        res.status(201).json({
            message: "Admin created successfully",
            admin: {
                _id: admin._id,
                name: admin.name,
                email: admin.email
            }
        });
    } catch (error) {
        next(error);
    }
});

// GET - Get all Admins
router.get("/", async (req, res, next) => {
    try {
        const admins = await Admin.find().select("-password");

        res.status(200).json(admins);
    } catch (error) {
        next(error);
    }
});

// GET - Get Admin by ID
router.get("/:id", validateAdminId, async (req, res, next) => {
    try {
        const admin = await Admin.findById(req.params.id).select("-password");

        if (!admin) {
            return res.status(404).json({
                message: "Admin not found"
            });
        }

        res.status(200).json(admin);
    } catch (error) {
        next(error);
    }
});

// PUT - Update Admin
router.put("/:id", validateAdminId, async (req, res, next) => {
    try {
        const { name, email, password } = req.body;

        const updates = {};

        if (name !== undefined) updates.name = name;
        if (email !== undefined) updates.email = email;
        if (password !== undefined) updates.password = password;

        if (Object.keys(updates).length === 0) {
            return res.status(400).json({
                message: "No fields provided for update"
            });
        }

        const admin = await Admin.findByIdAndUpdate(
            req.params.id,
            updates,
            {
                new: true,
                runValidators: true
            }
        ).select("-password");

        if (!admin) {
            return res.status(404).json({
                message: "Admin not found"
            });
        }

        res.status(200).json({
            message: "Admin updated successfully",
            admin
        });
    } catch (error) {
        next(error);
    }
});

// Export router
export default router;