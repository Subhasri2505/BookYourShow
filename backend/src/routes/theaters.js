const express = require("express");
const router = express.Router();
const Theater = require("../models/Theater");
const { protect, admin } = require("../middleware/authMiddleware");

// @route   GET /api/theaters
// @desc    Get all theaters
// @access  Public
router.get("/", async (req, res) => {
    try {
        const theaters = await Theater.find();
        res.json(theaters);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error" });
    }
});

// @route   POST /api/theaters
// @desc    Create a theater
// @access  Private/Admin
router.post("/", protect, admin, async (req, res) => {
    try {
        const theater = new Theater(req.body);
        const createdTheater = await theater.save();
        res.status(201).json(createdTheater);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error" });
    }
});

// @route   PUT /api/theaters/:id
// @desc    Update a theater
// @access  Private/Admin
router.put("/:id", protect, admin, async (req, res) => {
    try {
        const theater = await Theater.findById(req.params.id);

        if (theater) {
            Object.assign(theater, req.body);
            const updatedTheater = await theater.save();
            res.json(updatedTheater);
        } else {
            res.status(404).json({ message: "Theater not found" });
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error" });
    }
});

// @route   DELETE /api/theaters/:id
// @desc    Delete a theater
// @access  Private/Admin
router.delete("/:id", protect, admin, async (req, res) => {
    try {
        const theater = await Theater.findByIdAndDelete(req.params.id);

        if (theater) {
            res.json({ message: "Theater removed" });
        } else {
            res.status(404).json({ message: "Theater not found" });
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error" });
    }
});

module.exports = router;
