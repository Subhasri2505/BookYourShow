const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true
        },
        email: {
            type: String,
            required: true,
            unique: true
        },
        password: {
            type: String,
            required: true
        },
        role: {
            type: String,
            enum: ["User", "Admin", "Theatre Owner"],
            default: "User"
        },
        wishlist: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: "Movie"
            }
        ]
    },
    { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);
