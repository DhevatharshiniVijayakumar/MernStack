import mongoose from "mongoose";

const conversationSchema = new mongoose.Schema({

    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    title: {
        type: String,
        default: "New Chat"
    },

    messages: [
        {
            role: {
                type: String,
                enum: ["user", "bot"],
                required: true
            },

            content: {
                type: String,
                required: true
            },

            timestamp: {
                type: Date,
                default: Date.now
            }
        }
    ]

}, { timestamps: true });

const Conversation = mongoose.model(
    "Conversation",
    conversationSchema
);

export default Conversation;