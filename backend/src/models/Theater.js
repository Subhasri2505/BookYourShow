const mongoose = require("mongoose");

const theaterSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true
        },
        address: {
            type: String,
            required: true
        },
        city: {
            type: String,
            required: true
        },
        phone: {
            type: String,
            required: false
        },
        capacity: {
            type: Number,
            required: true
        },
        // We can add more complex fields like 'screens' or 'amenities' later if needed
    },
    { timestamps: true }
);

module.exports = mongoose.model("Theater", theaterSchema);
