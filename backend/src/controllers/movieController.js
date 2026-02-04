const Movie = require("../models/Movie");

// @desc    Get all movies with filters
// @route   GET /api/movies
// @access  Public
exports.getMovies = async (req, res) => {
    try {
        const { genre, language, city, search, isUpcoming } = req.query;
        let query = {};

        if (genre) query.genre = genre;
        if (language) query.language = language;
        if (isUpcoming) query.isUpcoming = isUpcoming === "true";
        if (search) {
            query.title = { $regex: search, $options: "i" };
        }

        // City-based filtering would ideally involve linking show -> theater -> city.
        // For simplicity in this controller, we'll return all movies, 
        // and let the frontend or a specific "shows-by-city" API handle city filtering.

        const movies = await Movie.find(query).sort({ releaseDate: -1 });
        res.json(movies);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error" });
    }
};

// @desc    Get movie by ID
// @route   GET /api/movies/:id
// @access  Public
exports.getMovieById = async (req, res) => {
    try {
        const movie = await Movie.findById(req.params.id);
        if (!movie) {
            return res.status(404).json({ message: "Movie not found" });
        }
        res.json(movie);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error" });
    }
};

// @desc    Add a new movie
// @route   POST /api/movies
// @access  Private/Admin
exports.addMovie = async (req, res) => {
    try {
        const movie = new Movie(req.body);
        const savedMovie = await movie.save();
        res.status(201).json(savedMovie);
    } catch (error) {
        console.error(error);
        res.status(400).json({ message: "Invalid movie data" });
    }
};

// @desc    Update movie
// @route   PUT /api/movies/:id
// @access  Private/Admin
exports.updateMovie = async (req, res) => {
    try {
        const movie = await Movie.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!movie) {
            return res.status(404).json({ message: "Movie not found" });
        }
        res.json(movie);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error" });
    }
};

// @desc    Delete movie
// @route   DELETE /api/movies/:id
// @access  Private/Admin
exports.deleteMovie = async (req, res) => {
    try {
        const movie = await Movie.findByIdAndDelete(req.params.id);
        if (!movie) {
            return res.status(404).json({ message: "Movie not found" });
        }
        res.json({ message: "Movie removed" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error" });
    }
};
