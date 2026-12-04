import express from "express";
import User from "../models/User.js";

import { validateUserId } from "../middleware/validateUserId.js";
import { uploadSingleFile } from "../middleware/uploadMiddleware.js";

import cloudinary from "../config/cloudinary.js";
import streamifier from "streamifier";

const router = express.Router();


// ========================================
// POST - CREATE USER
// ========================================

router.post("/", async (req, res, next) => {

    try {

        const {
            name,
            email,
            phone,
            age
        } = req.body;

        // Create new user in MongoDB
        const user = await User.create({
            name,
            email,
            phone,
            age
        });

        res.status(201).json({
            message: "User created successfully",
            user
        });

    } catch (error) {

        next(error);

    }

});


// ========================================
// GET - ALL USERS
// ========================================

router.get("/", async (req, res, next) => {

    try {

        const users = await User.find();

        res.status(200).json({
            count: users.length,
            users
        });

    } catch (error) {

        next(error);

    }

});


// ========================================
// GET - USER BY ID
// ========================================

router.get("/:id", validateUserId, async (req, res, next) => {

    try {

        const user = await User.findById(req.params.id);

        if (!user) {

            return res.status(404).json({
                message: "User not found"
            });

        }

        res.status(200).json({
            user
        });

    } catch (error) {

        next(error);

    }

});


// ========================================
// POST - UPLOAD FILE FOR A USER
// ========================================

router.post(
    "/:id/upload",

    // Middleware 1: Validate MongoDB user ID
    validateUserId,

    // Middleware 2: Receive uploaded image
    uploadSingleFile,

    // Middleware 3: Upload image to Cloudinary
    async (req, res, next) => {

        try {

            // STEP 1: Find user in MongoDB

            const user = await User.findById(req.params.id);

            if (!user) {

                return res.status(404).json({
                    message: "User not found"
                });

            }


            // STEP 2: Check whether a file was uploaded

            if (!req.file) {

                return res.status(400).json({
                    message: "Please select a file"
                });

            }


            // STEP 3: Upload image to Cloudinary

            const result = await new Promise((resolve, reject) => {

                const uploadStream = cloudinary.uploader.upload_stream(

                    {
                        folder: "mern-app/users",
                        resource_type: "image"
                    },

                    (error, result) => {

                        if (error) {

                            reject(error);

                        } else {

                            resolve(result);

                        }

                    }

                );

                // Convert Buffer into Readable Stream
                // Send image to Cloudinary

                streamifier
                    .createReadStream(req.file.buffer)
                    .pipe(uploadStream);

            });


            // STEP 4: Save Cloudinary details in MongoDB

            user.fileUrl = result.secure_url;

            user.filePublicId = result.public_id;

            user.fileName = req.file.originalname;

            user.fileMimeType = req.file.mimetype;


            // Save updated user

            await user.save();


            // STEP 5: Send response

            res.status(200).json({

                message: "Image uploaded successfully",

                fileUrl: result.secure_url,

                publicId: result.public_id,

                fileName: req.file.originalname,

                user

            });


        } catch (error) {

            next(error);

        }

    }

);


// ========================================
// DELETE - USER
// ========================================

router.delete("/:id", validateUserId, async (req, res, next) => {

    try {

        const user = await User.findByIdAndDelete(req.params.id);

        if (!user) {

            return res.status(404).json({
                message: "User not found"
            });

        }

        res.status(200).json({
            message: "User deleted successfully"
        });

    } catch (error) {

        next(error);

    }

});


// ========================================
// EXPORT ROUTER
// ========================================

export default router;