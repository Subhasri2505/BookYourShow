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

    if (loading) return (
        <div className="container" style={{ marginTop: '4rem', textAlign: 'center' }}>
            <div className="glass" style={{ padding: '2rem', borderRadius: '20px' }}>
                <h2>Loading experiences...</h2>
            </div>
        </div>
    );

    return (
        <div className="home-page">
            {/* Hero Section */}
            <header className="hero container">
                <div className="hero-content glass">
                    <h1>Your Portal to <span className="logo">Entertainment</span></h1>
                    <p>Book tickets for the latest movies and events in your city.</p>
                    <div className="hero-actions">
                        <button className="btn btn-primary">Book Now</button>
                        <button className="btn btn-secondary">Upcoming Movies</button>
                    </div>
                </div>
            </header>

            <main className="container main-content" style={{ marginTop: '3rem' }}>
                <div className="section-header">
                    <h2>Recommended Movies</h2>
                    <Link to="/movies" className="view-all">View All →</Link>
                </div>

                <div className="movie-grid">
                    {movies.map((movie) => (
                        <div key={movie._id} className="movie-card card">
                            <div className="poster-wrapper">
                                {movie.poster ? (
                                    <img
                                        src={movie.poster}
                                        alt={movie.title}
                                        referrerPolicy="no-referrer"
                                        onError={(e) => { e.target.onerror = null; e.target.src = "https://via.placeholder.com/300x450?text=No+Image"; }}
                                    />
                                ) : (
                                    <div className="no-poster">No Poster</div>
                                )}
                                <div className="badge">{movie.rating || 'N/A'} ⭐</div>
                            </div>
                            <div className="movie-info">
                                <h3>{movie.title}</h3>
                                <p className="movie-meta">{Array.isArray(movie.genre) ? movie.genre.join(', ') : movie.genre}</p>
                                <Link to={`/booking/${movie._id}`} className="btn btn-primary btn-full">Book Now</Link>
                            </div>
                        </div>
                    ))}
                </div>

                {movies.length === 0 && (
                    <div className="empty-state glass">
                        <p>No movies showing currently. Check back soon!</p>
                    </div>
                )}
            </main>
        </div>
    );
};

export default Home;
