import { useState, useEffect } from "react";
import api from "../api/axios";

const AdminDashboard = () => {
    const [movieForm, setMovieForm] = useState({
        title: "", description: "", duration: "", genre: "", language: "", releaseDate: "", poster: ""
    });
    const [message, setMessage] = useState("");
    const [existingMovies, setExistingMovies] = useState([]);

    const fetchMovies = async () => {
        try {
            const { data } = await api.get("/movies");
            setExistingMovies(data);
        } catch (error) {
            console.error("Failed to fetch movies");
        }
    };

    useEffect(() => {
        fetchMovies();
    }, []);

    const handleMovieChange = (e) => setMovieForm({ ...movieForm, [e.target.name]: e.target.value });

    const handleDeleteMovie = async (id) => {
        if (window.confirm("Are you sure? This action is irreversible.")) {
            try {
                await api.delete(`/movies/${id}`);
                setMessage("Experience removed successfully!");
                fetchMovies();
            } catch (error) {
                setMessage("Failed to remove movie.");
            }
        }
    };

    const handleAddMovie = async (e) => {
        e.preventDefault();
        try {
            await api.post("/movies", movieForm);
            setMessage("New experience added!");
            setMovieForm({ title: "", description: "", duration: "", genre: "", language: "", releaseDate: "", poster: "" });
            fetchMovies();
        } catch (error) {
            setMessage("Failed to add movie.");
        }
    };

    return (
        <div className="admin-dashboard container">
            <header className="dashboard-header">
                <h1>Global <span className="logo">Admin</span> Control</h1>
                <p>Manage the global catalog of movies and events.</p>
            </header>

            {message && (
                <div className="alert-message glass">
                    {message}
                    <button onClick={() => setMessage("")} className="close-btn">×</button>
                </div>
            )}

            <div className="dashboard-grid">
                <section className="form-section card glass">
                    <h2>Add New Experience</h2>
                    <form onSubmit={handleAddMovie} className="movie-form">
                        <div className="input-group">
                            <label>Movie Title</label>
                            <input name="title" value={movieForm.title} onChange={handleMovieChange} required placeholder="e.g. Inception" />
                        </div>
                        <div className="input-group">
                            <label>Description</label>
                            <input name="description" value={movieForm.description} onChange={handleMovieChange} required placeholder="Brief plot summary..." />
                        </div>
                        <div className="input-grid-small">
                            <div className="input-group">
                                <label>Duration (min)</label>
                                <input type="number" name="duration" value={movieForm.duration} onChange={handleMovieChange} required />
                            </div>
                            <div className="input-group">
                                <label>Release Date</label>
                                <input type="date" name="releaseDate" value={movieForm.releaseDate} onChange={handleMovieChange} required />
                            </div>
                        </div>
                        <div className="input-group">
                            <label>Genre (comma separated)</label>
                            <input name="genre" value={movieForm.genre} onChange={handleMovieChange} required placeholder="Action, Sci-Fi" />
                        </div>
                        <div className="input-group">
                            <label>Language</label>
                            <input name="language" value={movieForm.language} onChange={handleMovieChange} required placeholder="English, Hindi" />
                        </div>
                        <div className="input-group">
                            <label>Poster URL</label>
                            <input name="poster" value={movieForm.poster} onChange={handleMovieChange} required placeholder="https://image-url.com/poster.jpg" />
                        </div>
                        <button className="btn btn-primary btn-full">Publish Movie</button>
                    </form>
                </section>

                <section className="list-section">
                    <div className="section-header">
                        <h2>Existing Experiences</h2>
                        <span className="count">{existingMovies.length} total</span>
                    </div>
                    <div className="movie-list-compact">
                        {existingMovies.map(movie => (
                            <div key={movie._id} className="compact-card glass">
                                <img src={movie.poster} alt="" onError={(e) => { e.target.onerror = null; e.target.src = "https://via.placeholder.com/60x90"; }} />
                                <div className="info">
                                    <h4>{movie.title}</h4>
                                    <p>{movie.genre}</p>
                                </div>
                                <button onClick={() => handleDeleteMovie(movie._id)} className="delete-icon-btn">🗑️</button>
                            </div>
                        ))}
                    </div>
                </section>
            </div>
        </div>
    );
};

export default AdminDashboard;
