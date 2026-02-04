const mongoose = require("mongoose");

const showSchema = new mongoose.Schema(
    {
        movie: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Movie",
            required: true
        },
        screen: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Screen",
            required: true
        },
        theatre: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Theater",
            required: true
        },
        startTime: {
            type: Date,
            required: true
        },
        endTime: {
            type: Date,
            required: true
        },
        basePrice: {
            type: Number,
            required: true
        },
        dynamicPricingMultiplier: {
            type: Number,
            default: 1.0
        }
    },
    { timestamps: true }
);

module.exports = mongoose.model("Show", showSchema);
