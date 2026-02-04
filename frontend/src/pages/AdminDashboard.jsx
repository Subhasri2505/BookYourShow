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

    // Fetch movies on mount and after adding/deleting
    useEffect(() => {
        fetchMovies();
    }, []);

    const handleMovieChange = (e) => setMovieForm({ ...movieForm, [e.target.name]: e.target.value });

    const handleDeleteMovie = async (id) => {
        if (window.confirm("Are you sure you want to delete this movie?")) {
            try {
                await api.delete(`/movies/${id}`);
                setMessage("Movie deleted successfully!");
                fetchMovies(); // Refresh list
            } catch (error) {
                setMessage("Failed to delete movie.");
            }
        }
    };

    const handleAddMovie = async (e) => {
        e.preventDefault();
        try {
            await api.post("/movies", movieForm);
            setMessage("Movie added successfully!");
            setMovieForm({ title: "", description: "", duration: "", genre: "", language: "", releaseDate: "", poster: "" });
            fetchMovies();
        } catch (error) {
            setMessage("Failed to add movie.");
        }
    };

    return (
        <div className="container">
            <h1 style={{ marginBottom: "20px" }}>Admin Dashboard</h1>
            {message && <div style={{ marginBottom: "20px", padding: "10px", backgroundColor: "#333", borderRadius: "4px" }}>{message}</div>}

            <div className="card" style={{ maxWidth: "600px", margin: "0 auto" }}>
                <h2>Add Movie</h2>
                <form onSubmit={handleAddMovie}>
                    <div className="form-group"><label>Title</label><input name="title" value={movieForm.title} onChange={handleMovieChange} required /></div>
                    <div className="form-group"><label>Description</label><input name="description" value={movieForm.description} onChange={handleMovieChange} required /></div>
                    <div className="form-group"><label>Duration (mins)</label><input type="number" name="duration" value={movieForm.duration} onChange={handleMovieChange} required /></div>
                    <div className="form-group"><label>Genre</label><input name="genre" value={movieForm.genre} onChange={handleMovieChange} required /></div>
                    <div className="form-group"><label>Language</label><input name="language" value={movieForm.language} onChange={handleMovieChange} required /></div>
                    <div className="form-group"><label>Release Date</label><input type="date" name="releaseDate" value={movieForm.releaseDate} onChange={handleMovieChange} required /></div>
                    <div className="form-group">
                        <label>Poster URL <small style={{ color: "#888" }}>(Must be a direct image link like .jpg or .png)</small></label>
                        <input name="poster" value={movieForm.poster} onChange={handleMovieChange} required />
                    </div>
                    <button className="btn btn-primary">Add Movie</button>
                </form>
            </div>

            <div className="card" style={{ marginTop: "20px" }}>
                <h2>Existing Movies</h2>
                {existingMovies.length === 0 ? <p>No movies found.</p> : (
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))", gap: "20px", marginTop: "15px" }}>
                        {existingMovies.map(movie => (
                            <div key={movie._id} style={{ backgroundColor: "#333", borderRadius: "8px", padding: "10px", textAlign: "center" }}>
                                <div style={{ height: "200px", overflow: "hidden", marginBottom: "10px" }}>
                                    <img
                                        src={movie.poster}
                                        alt={movie.title}
                                        referrerPolicy="no-referrer"
                                        style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: "4px" }}
                                        onError={(e) => { e.target.onerror = null; e.target.src = "https://via.placeholder.com/150x200?text=No+Image"; }}
                                    />
                                </div>
                                <h4 style={{ marginBottom: "5px", fontSize: "0.9rem" }}>{movie.title}</h4>
                                <button
                                    onClick={() => handleDeleteMovie(movie._id)}
                                    style={{ backgroundColor: "#e50914", color: "white", border: "none", padding: "5px 10px", borderRadius: "4px", cursor: "pointer", width: "100%", fontSize: "0.8rem" }}
                                >
                                    Delete
                                </button>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default AdminDashboard;
