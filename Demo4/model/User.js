import mongoose from "mongoose";
const userSchme=new mongoose.Schema({
    name:{
        type: String,
        required:true,
        trim: true,
        minlength: 3,
        maxlength: 50
        },
    email:{
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true,
        maxlength: 100
    },
    phone: {
        type: String,
        required: true,
        trim: true
    },
    age: {
        type: Number,
        required: true,
        min: 18,
        max: 100
    },
    isValidUser: {
        type: Boolean,
        default: trusted
    },
    role: {
        type: String,
        enum: ["User","Admin"],
        default: "User"

    }
},{
    timeStamps: true
});

const User= mongoose.model("User" , userSchme);
export default User;
