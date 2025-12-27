const express = require("express");
const router = express.Router();
const Movie = require("../models/Movie");
const { protect, admin } = require("../middleware/authMiddleware");

// @route   GET /api/movies
// @desc    Get all movies
// @access  Public
router.get("/", async (req, res) => {
    try {
        const movies = await Movie.find();
        res.json(movies);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error" });
    }
});

// @route   GET /api/movies/:id
// @desc    Get movie by ID
// @access  Public
router.get("/:id", async (req, res) => {
    try {
        const movie = await Movie.findById(req.params.id);
        if (movie) {
            res.json(movie);
        } else {
            res.status(404).json({ message: "Movie not found" });
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error" });
    }
});

// @route   POST /api/movies
// @desc    Create a movie
// @access  Private/Admin
router.post("/", protect, admin, async (req, res) => {
    try {
        const movie = new Movie(req.body);
        const createdMovie = await movie.save();
        res.status(201).json(createdMovie);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error" });
    }
});

// @route   PUT /api/movies/:id
// @desc    Update a movie
// @access  Private/Admin
router.put("/:id", protect, admin, async (req, res) => {
    try {
        const movie = await Movie.findById(req.params.id);

        if (movie) {
            Object.assign(movie, req.body);
            const updatedMovie = await movie.save();
            res.json(updatedMovie);
        } else {
            res.status(404).json({ message: "Movie not found" });
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error" });
    }
});

// @route   DELETE /api/movies/:id
// @desc    Delete a movie
// @access  Private/Admin
router.delete("/:id", protect, admin, async (req, res) => {
    try {
        const movie = await Movie.findByIdAndDelete(req.params.id);

        if (movie) {
            res.json({ message: "Movie removed" });
        } else {
            res.status(404).json({ message: "Movie not found" });
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error" });
    }
});

module.exports = router;
