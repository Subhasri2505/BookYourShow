import { useState, useEffect, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/axios";
import AuthContext from "../context/AuthContext";

const BookingPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useContext(AuthContext);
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
        if (!process.env.NODE_ENV || process.env.NODE_ENV === 'development') {
            // Basic validation
            if (!selectedTheater || !seats || !showtime) {
                alert("Please fill all fields");
                return;
            }
        }

        try {
            await api.post("/bookings", {
                movie: id,
                theater: selectedTheater,
                showtime: showtime, // In real app, this would be a date object
                seats: seats.split(",").map(s => s.trim()),
                totalPrice: 100 * seats.split(",").length // Mock price calculation
            });
            alert("Booking Successful!");
            navigate("/");
        } catch (error) {
            alert("Booking Failed");
        }
    };

    if (!movie) return <div className="container">Loading...</div>;

    return (
        <div className="container">
            <div className="card">
                <h2>Book Tickets for: {movie.title}</h2>
                <form onSubmit={handleBook}>
                    <div className="form-group">
                        <label>Select Theater</label>
                        <select value={selectedTheater} onChange={(e) => setSelectedTheater(e.target.value)} required>
                            <option value="">Select a theater</option>
                            {theaters.map(t => (
                                <option key={t._id} value={t._id}>{t.name} - {t.city}</option>
                            ))}
                        </select>
                    </div>
                    <div className="form-group">
                        <label>Showtime</label>
                        <input type="datetime-local" value={showtime} onChange={(e) => setShowtime(e.target.value)} required />
                    </div>
                    <div className="form-group">
                        <label>Seats (comma separated, e.g. A1, A2)</label>
                        <input value={seats} onChange={(e) => setSeats(e.target.value)} required />
                    </div>
                    <button className="btn btn-primary">Confirm Booking</button>
                </form>
            </div>
        </div>
    );
};

export default BookingPage;
