const express = require("express");
const router = express.Router();
const {
    getTheaters,
    addTheater,
    addScreen,
    getShows,
    createShow
} = require("../controllers/theaterController");
const { protect, authorize } = require("../middleware/authMiddleware");

// Public routes
router.get("/", getTheaters);
router.get("/shows", getShows);

// Owner routes
router.post("/", protect, authorize("Theatre Owner", "Admin"), addTheater);
router.post("/:id/screens", protect, authorize("Theatre Owner", "Admin"), addScreen);
router.post("/shows", protect, authorize("Theatre Owner", "Admin"), createShow);

module.exports = router;
