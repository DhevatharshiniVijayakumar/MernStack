import mongoose from "mongoose";

const userSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true
    },

    email: {
        type: String,
        required: true,
        unique: true
    },

    phone: {
        type: String
    },

    age: {
        type: Number
    },

    fileUrl: {
        type: String,
        default: ""
    },

    filePublicId: {
        type: String,
        default: ""
    },

    fileName: {
        type: String,
        default: ""
    },

    fileMimeType: {
        type: String,
        default: ""
    }

}, {
    timestamps: true
});

const User = mongoose.model("User", userSchema);

export default User;