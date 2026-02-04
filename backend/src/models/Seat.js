const mongoose = require("mongoose");

const seatSchema = new mongoose.Schema(
    {
        show: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Show",
            required: true
        },
        seatNumber: {
            type: String, // e.g., "A1"
            required: true
        },
        status: {
            type: String,
            enum: ["Available", "Locked", "Booked"],
            default: "Available"
        },
        lockedBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            default: null
        },
        lockExpiresAt: {
            type: Date,
            default: null
        }
    },
    { timestamps: true }
);

// TTL Index for automatic unlocking: MongoDB will remove documents after their lock expires
// If we want real-time update we could use a background job, but TTL is efficient for clean-up.
// Indexing on lockExpiresAt to enable TTL
seatSchema.index({ lockExpiresAt: 1 }, { expireAfterSeconds: 0 });

module.exports = mongoose.model("Seat", seatSchema);
