import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true
        },

        price: {
            type: Number,
            required: true,
            min: 0
        },

        category: {
            type: String,
            required: true
        },

        stock: {
            type: Number,
            required: true,
            min: 0,
            default: 0
        },

        availability: {
            type: String,
            enum: ["Available", "Out of Stock"],
            default: "Available"
        },

        imageUrl: {
            type: String,
            default: ""
        },

        imagePublicId: {
            type: String,
            default: ""
        }
    },
    {
        timestamps: true
    }
);

const Product = mongoose.model("Product", productSchema);

export default Product;