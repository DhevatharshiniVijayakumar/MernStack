import Conversation from "../models/Conversation.js";

// BASIC CHATBOT RESPONSE ENGINE
const generateBotResponse = (message) => {

    const text = message.toLowerCase().trim();

    if (/^(hi|hello|hey)\b/.test(text)) {
        return "Hello! 👋 Welcome to our AI Chatbot. How can I help you today?";
    }

    if (text.includes("your name")) {
        return "I'm your Basic AI Chatbot. You can ask me questions!";
    }

    if (text.includes("how are you")) {
        return "I'm doing great! Thanks for asking. How can I help you?";
    }

    if (text.includes("who created you")) {
        return "I was created using React, Node.js, Express.js and MongoDB.";
    }

    if (text.includes("javascript")) {
        return "JavaScript is a programming language used for frontend and backend development.";
    }

    if (text.includes("react")) {
        return "React is a JavaScript library used to build interactive user interfaces.";
    }

    if (text.includes("node")) {
        return "Node.js is a JavaScript runtime environment used for backend development.";
    }

    if (text.includes("api")) {
        return "API stands for Application Programming Interface. It allows applications to communicate with each other.";
    }

    if (text.includes("python")) {
        return "Python is a popular programming language used in AI, machine learning, automation and web development.";
    }

    if (text.includes("help")) {
        return "Sure! I can answer basic questions about programming, JavaScript, React, Node.js and Python.";
    }

    if (text.includes("thank")) {
        return "You're welcome! 😊 Let me know if you need anything else.";
    }

    if (text.includes("bye")) {
        return "Goodbye! Have a wonderful day! 👋";
    }

    return "That's an interesting question! I'm currently a basic rule-based chatbot, so I don't know the answer yet. Try asking me about JavaScript, React, Node.js or Python.";
};


// CREATE NEW CONVERSATION
export const createConversation = async (req, res) => {
    try {
        const conversation = await Conversation.create({
            user: req.user.id,
            title: "New Chat",
            messages: []
        });

        res.status(201).json(conversation);

    } catch (error) {
        res.status(500).json({
            message: "Could not create conversation"
        });
    }
};


// GET ALL CONVERSATIONS
export const getConversations = async (req, res) => {
    try {
        const conversations = await Conversation.find({
            user: req.user.id
        })
        .select("title createdAt updatedAt")
        .sort({ updatedAt: -1 });

        res.json(conversations);

    } catch (error) {
        res.status(500).json({
            message: "Could not load conversations"
        });
    }
};


// GET SINGLE CONVERSATION
export const getConversation = async (req, res) => {
    try {
        const conversation = await Conversation.findOne({
            _id: req.params.id,
            user: req.user.id
        });

        if (!conversation) {
            return res.status(404).json({
                message: "Conversation not found"
            });
        }

        res.json(conversation);

    } catch (error) {
        res.status(400).json({
            message: "Invalid conversation ID"
        });
    }
};


// SEND MESSAGE
export const sendMessage = async (req, res) => {
    try {
        const { message } = req.body;

        if (typeof message !== "string" || !message.trim()) {
            return res.status(400).json({
                message: "Message cannot be empty"
            });
        }

        if (message.length > 5000) {
            return res.status(400).json({
                message: "Message is too long"
            });
        }

        const conversation = await Conversation.findOne({
            _id: req.params.id,
            user: req.user.id
        });

        if (!conversation) {
            return res.status(404).json({
                message: "Conversation not found"
            });
        }

        const userMessage = message.trim();

        conversation.messages.push({
            role: "user",
            content: userMessage
        });

        const botReply = generateBotResponse(userMessage);

        conversation.messages.push({
            role: "bot",
            content: botReply
        });

        if (conversation.title === "New Chat") {
            conversation.title =
                userMessage.substring(0, 35);
        }

        await conversation.save();

        res.json({
            userMessage,
            botReply,
            conversation
        });

    } catch (error) {
        res.status(500).json({
            message: "Could not send message"
        });
    }
};


// DELETE CONVERSATION
export const deleteConversation = async (req, res) => {
    try {
        const conversation = await Conversation.findOneAndDelete({
            _id: req.params.id,
            user: req.user.id
        });

        if (!conversation) {
            return res.status(404).json({
                message: "Conversation not found"
            });
        }

        res.json({
            message: "Conversation deleted successfully"
        });

    } catch (error) {
        res.status(400).json({
            message: "Invalid conversation ID"
        });
    }
};