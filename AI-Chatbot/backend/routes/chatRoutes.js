import express from "express";

import authMiddleware from "../middleware/authMiddleware.js";

import {
    createConversation,
    getConversations,
    getConversation,
    sendMessage,
    deleteConversation
} from "../controllers/chatController.js";

const router = express.Router();

router.use(authMiddleware);

router.post("/conversations", createConversation);

router.get("/conversations", getConversations);

router.get("/conversations/:id", getConversation);

router.post("/conversations/:id/messages", sendMessage);

router.delete("/conversations/:id", deleteConversation);

export default router;