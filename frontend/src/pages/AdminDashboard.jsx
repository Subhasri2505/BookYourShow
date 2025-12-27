import { useState } from "react";
import api from "../api/axios";

const AdminDashboard = () => {
    const [movieForm, setMovieForm] = useState({
        title: "", description: "", duration: "", genre: "", language: "", releaseDate: "", poster: ""
    });
    const [theaterForm, setTheaterForm] = useState({
        name: "", address: "", city: "", capacity: ""
    });
    const [message, setMessage] = useState("");

    const handleMovieChange = (e) => setMovieForm({ ...movieForm, [e.target.name]: e.target.value });
    const handleTheaterChange = (e) => setTheaterForm({ ...theaterForm, [e.target.name]: e.target.value });

    const handleAddMovie = async (e) => {
        e.preventDefault();
        try {
            await api.post("/movies", movieForm);
            setMessage("Movie added successfully!");
            setMovieForm({ title: "", description: "", duration: "", genre: "", language: "", releaseDate: "", poster: "" });
        } catch (error) {
            setMessage("Failed to add movie.");
        }
    };

    const handleAddTheater = async (e) => {
        e.preventDefault();
        try {
            await api.post("/theaters", theaterForm);
            setMessage("Theater added successfully!");
            setTheaterForm({ name: "", address: "", city: "", capacity: "" });
        } catch (error) {
            setMessage("Failed to add theater.");
        }
    };

    return (
        <div className="container">
            <h1 style={{ marginBottom: "20px" }}>Admin Dashboard</h1>
            {message && <div style={{ marginBottom: "20px", padding: "10px", backgroundColor: "#333", borderRadius: "4px" }}>{message}</div>}

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
                <div className="card">
                    <h2>Add Movie</h2>
                    <form onSubmit={handleAddMovie}>
                        <div className="form-group"><label>Title</label><input name="title" value={movieForm.title} onChange={handleMovieChange} required /></div>
                        <div className="form-group"><label>Description</label><input name="description" value={movieForm.description} onChange={handleMovieChange} required /></div>
                        <div className="form-group"><label>Duration (mins)</label><input type="number" name="duration" value={movieForm.duration} onChange={handleMovieChange} required /></div>
                        <div className="form-group"><label>Genre</label><input name="genre" value={movieForm.genre} onChange={handleMovieChange} required /></div>
                        <div className="form-group"><label>Language</label><input name="language" value={movieForm.language} onChange={handleMovieChange} required /></div>
                        <div className="form-group"><label>Release Date</label><input type="date" name="releaseDate" value={movieForm.releaseDate} onChange={handleMovieChange} required /></div>
                        <div className="form-group"><label>Poster URL</label><input name="poster" value={movieForm.poster} onChange={handleMovieChange} required /></div>
                        <button className="btn btn-primary">Add Movie</button>
                    </form>
                </div>

                <div className="card">
                    <h2>Add Theater</h2>
                    <form onSubmit={handleAddTheater}>
                        <div className="form-group"><label>Name</label><input name="name" value={theaterForm.name} onChange={handleTheaterChange} required /></div>
                        <div className="form-group"><label>Address</label><input name="address" value={theaterForm.address} onChange={handleTheaterChange} required /></div>
                        <div className="form-group"><label>City</label><input name="city" value={theaterForm.city} onChange={handleTheaterChange} required /></div>
                        <div className="form-group"><label>Capacity</label><input type="number" name="capacity" value={theaterForm.capacity} onChange={handleTheaterChange} required /></div>
                        <button className="btn btn-primary">Add Theater</button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
