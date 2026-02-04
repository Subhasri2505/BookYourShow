const express = require("express");
const router = express.Router();
const {
    lockSeats,
    confirmBooking,
    getMyBookings
} = require("../controllers/bookingController");
const { protect, authorize } = require("../middleware/authMiddleware");

// @route   POST /api/bookings/lock
router.post("/lock", protect, lockSeats);

// @route   POST /api/bookings/confirm
router.post("/confirm", protect, confirmBooking);

// @route   GET /api/bookings/my-bookings
router.get("/my-bookings", protect, getMyBookings);

// Legacy/Admin routes (refactored if needed)
const Booking = require("../models/Booking");
router.get("/", protect, authorize("Admin"), async (req, res) => {
    try {
        const bookings = await Booking.find()
            .populate("user", "name email")
            .populate("movie", "title")
            .populate("theater", "name");
        res.json(bookings);
    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
});

module.exports = router;
