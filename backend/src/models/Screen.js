const mongoose = require("mongoose");

const screenSchema = new mongoose.Schema(
    {
        theatre: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Theater",
            required: true
        },
        name: {
            type: String,
            required: true
        },
        totalSeats: {
            type: Number,
            required: true
        },
        layout: {
            rows: { type: Number, required: true },
            cols: { type: Number, required: true }
        }
    },
    { timestamps: true }
);

module.exports = mongoose.model("Screen", screenSchema);
