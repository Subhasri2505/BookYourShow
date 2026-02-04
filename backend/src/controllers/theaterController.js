const Theater = require("../models/Theater");
const Show = require("../models/Show");
const Screen = require("../models/Screen");

// @desc    Get all theaters in a city
// @route   GET /api/theaters
// @access  Public
exports.getTheaters = async (req, res) => {
    try {
        const { city } = req.query;
        let query = {};
        if (city) query.city = { $regex: city, $options: "i" };

        const theaters = await Theater.find(query);
        res.json(theaters);
    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
};

// @desc    Add a theater
// @route   POST /api/theaters
// @access  Private/Theatre Owner
exports.addTheater = async (req, res) => {
    try {
        const theater = new Theater({
            ...req.body,
            owner: req.user._id
        });
        const savedTheater = await theater.save();
        res.status(201).json(savedTheater);
    } catch (error) {
        res.status(400).json({ message: "Invalid data" });
    }
};

// @desc    Add a screen to theater
// @route   POST /api/theaters/:id/screens
// @access  Private/Theatre Owner
exports.addScreen = async (req, res) => {
    try {
        const theater = await Theater.findById(req.params.id);
        if (!theater || theater.owner.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: "Unauthorized" });
        }

        const screen = new Screen({
            ...req.body,
            theatre: req.params.id
        });
        const savedScreen = await screen.save();
        res.status(201).json(savedScreen);
    } catch (error) {
        res.status(400).json({ message: "Invalid data" });
    }
};

// @desc    Create a show
// @route   POST /api/shows
// @access  Private/Theatre Owner
exports.createShow = async (req, res) => {
    try {
        const { movie, screen, startTime, basePrice } = req.body;

        // Find screen to get theater ID
        const selectedScreen = await Screen.findById(screen);
        if (!selectedScreen) return res.status(404).json({ message: "Screen not found" });

        const show = new Show({
            movie,
            screen,
            theatre: selectedScreen.theatre,
            startTime,
            endTime: new Date(new Date(startTime).getTime() + 3 * 60 * 60 * 1000), // Mock 3h duration
            basePrice
        });

        const savedShow = await show.save();
        res.status(201).json(savedShow);
    } catch (error) {
        res.status(400).json({ message: "Invalid data" });
    }
};

// @desc    Get shows for a movie in a city
// @route   GET /api/shows
// @access  Public
exports.getShows = async (req, res) => {
    try {
        const { movie, city, date } = req.query;
        let query = { movie };

        // This query requires a bit more complex logic to filter by theater city
        const shows = await Show.find(query)
            .populate({
                path: "theatre",
                match: city ? { city: { $regex: city, $options: "i" } } : {}
            })
            .populate("screen")
            .populate("movie");

        // Filter out shows where theater didn't match the city
        const filteredShows = shows.filter(show => show.theatre !== null);

        res.json(filteredShows);
    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
};
