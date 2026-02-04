import { useState, useEffect, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/axios";
import AuthContext from "../context/AuthContext";

const BookingPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [movie, setMovie] = useState(null);
    const [theaters, setTheaters] = useState([]);
    const [selectedTheater, setSelectedTheater] = useState("");
    const [seats, setSeats] = useState("");
    const [showtime, setShowtime] = useState("");

    useEffect(() => {
        const fetchData = async () => {
            try {
                const movieRes = await api.get(`/movies/${id}`);
                setMovie(movieRes.data);
                const theaterRes = await api.get("/theaters");
                setTheaters(theaterRes.data);
            } catch (error) {
                console.error("Failed to fetch data");
            }
        };
        fetchData();
    }, [id]);

    const handleBook = async (e) => {
        e.preventDefault();
        try {
            // Updated to match new backend logic eventually
            await api.post("/bookings/lock", {
                showId: "placeholder_show_id", // In real flow, user selects show first
                seatNumbers: seats.split(",").map(s => s.trim())
            });
            alert("Seats locked! Proceeding to payment (Simulated)");
            // After successful "payment"
            await api.post("/bookings/confirm", {
                showId: "placeholder_show_id",
                seatNumbers: seats.split(",").map(s => s.trim()),
                transactionId: "MOCK_TXN_" + Date.now(),
                paymentMethod: "Credit Card",
                amount: 150 * seats.split(",").length
            });
            alert("Booking Confirmed!");
            navigate("/");
        } catch (error) {
            alert(error.response?.data?.message || "Booking Failed");
        }
    };

    if (!movie) return (
        <div className="container" style={{ marginTop: '4rem', textAlign: 'center' }}>
            <div className="glass" style={{ padding: '2rem', borderRadius: '20px' }}>
                <h2>Loading movie details...</h2>
            </div>
        </div>
    );

    return (
        <div className="booking-page container">
            <div className="booking-hero glass">
                <div className="movie-poster-large">
                    {movie.poster ? (
                        <img
                            src={movie.poster}
                            alt={movie.title}
                            referrerPolicy="no-referrer"
                            onError={(e) => { e.target.onerror = null; e.target.src = "https://via.placeholder.com/400x600?text=No+Image"; }}
                        />
                    ) : (
                        <div className="no-poster-large">No Image Available</div>
                    )}
                </div>
                <div className="booking-details">
                    <span className="badge-primary">{movie.genre}</span>
                    <h1>{movie.title}</h1>
                    <div className="movie-stats">
                        <span>🕒 {movie.duration} mins</span>
                        <span>⭐ {movie.rating || 'N/A'}</span>
                        <span>🌐 {movie.language}</span>
                    </div>
                    <p className="description">{movie.description}</p>
                </div>
            </div>

            <section className="booking-section">
                <div className="card glass">
                    <h2>Select Your Experience</h2>
                    <form onSubmit={handleBook} className="booking-form">
                        <div className="input-grid">
                            <div className="input-group">
                                <label>Theater</label>
                                <select
                                    className="glass"
                                    value={selectedTheater}
                                    onChange={(e) => setSelectedTheater(e.target.value)}
                                    required
                                >
                                    <option value="">Choose a venue</option>
                                    {theaters.map(t => (
                                        <option key={t._id} value={t._id}>{t.name} - {t.city}</option>
                                    ))}
                                </select>
                            </div>
                            <div className="input-group">
                                <label>Preferred Show Date & Time</label>
                                <input
                                    type="datetime-local"
                                    value={showtime}
                                    onChange={(e) => setShowtime(e.target.value)}
                                    required
                                />
                            </div>
                        </div>

                        <div className="input-group">
                            <label>Seats Selection (e.g., A1, A2, B3)</label>
                            <input
                                placeholder="Enter seat numbers separated by commas"
                                value={seats}
                                onChange={(e) => setSeats(e.target.value)}
                                required
                            />
                        </div>

                        <div className="price-summary card glass">
                            <div className="price-row">
                                <span>Ticket Price</span>
                                <span>₹150.00</span>
                            </div>
                            <div className="price-row">
                                <span>Qty</span>
                                <span>{seats ? seats.split(',').length : 0}</span>
                            </div>
                            <div className="price-row total">
                                <span>Total Amount</span>
                                <span>₹{(seats ? seats.split(',').length : 0) * 150}.00</span>
                            </div>
                        </div>

                        <button className="btn btn-primary btn-full btn-lg">
                            Secure My Seats
                        </button>
                    </form>
                </div>
            </section>
        </div>
    );
};

export default BookingPage;
