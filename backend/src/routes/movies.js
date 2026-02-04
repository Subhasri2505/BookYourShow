const express = require("express");
const router = express.Router();
const {
    getMovies,
    getMovieById,
    addMovie,
    updateMovie,
    deleteMovie
} = require("../controllers/movieController");
const { protect, authorize } = require("../middleware/authMiddleware");

// Public routes
router.get("/", getMovies);
router.get("/:id", getMovieById);

// Admin routes
router.post("/", protect, authorize("Admin"), addMovie);
router.put("/:id", protect, authorize("Admin"), updateMovie);
router.delete("/:id", protect, authorize("Admin"), deleteMovie);

module.exports = router;
