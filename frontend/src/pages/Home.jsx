import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";

const Home = () => {
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchMovies = async () => {
            try {
                const { data } = await api.get("/movies");
                setMovies(data);
            } catch (error) {
                console.error("Failed to fetch movies", error);
            } finally {
                setLoading(false);
            }
        };
        fetchMovies();
    }, []);

    if (loading) return <div className="container" style={{ color: "white" }}>Loading movies...</div>;

    return (
        <div className="container">
            <h1 style={{ marginBottom: "20px" }}>Now Showing</h1>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: "20px" }}>
                {movies.map((movie) => (
                    <div key={movie._id} className="card" style={{ padding: "0", overflow: "hidden" }}>
                        <div style={{ height: "300px", backgroundColor: "#333", display: "flex", alignItems: "center", justifyContent: "center" }}>
                            {/* Placeholder for functionality without real images */}
                            {movie.poster ? <img src={movie.poster} alt={movie.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} onError={(e) => { e.target.style.display = 'none' }} /> : <span style={{ color: "#888" }}>No Poster</span>}
                        </div>
                        <div style={{ padding: "15px" }}>
                            <h3 style={{ marginBottom: "10px" }}>{movie.title}</h3>
                            <p style={{ color: "#b3b3b3", fontSize: "0.9rem", marginBottom: "5px" }}>{movie.genre} | {movie.language}</p>
                            <Link to={`/booking/${movie._id}`} className="btn btn-primary" style={{ width: "100%", marginTop: "10px", display: "inline-block", textAlign: "center" }}>Book Ticket</Link>
                        </div>
                    </div>
                ))}
            </div>
            {movies.length === 0 && <p style={{ textAlign: "center", color: "#888" }}>No movies available. Admin needs to add some!</p>}
        </div>
    );
};

export default Home;
