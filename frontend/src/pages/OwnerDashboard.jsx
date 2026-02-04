import { useState, useEffect } from "react";
import api from "../api/axios";

const OwnerDashboard = () => {
    const [theaters, setTheaters] = useState([]);
    const [theaterForm, setTheaterForm] = useState({ name: "", address: "", city: "" });
    const [screenForm, setScreenForm] = useState({ name: "", totalSeats: 100, rows: 10, cols: 10, theaterId: "" });
    const [message, setMessage] = useState("");

    const fetchMyTheaters = async () => {
        try {
            const { data } = await api.get("/theaters");
            // In a real app, this should filter by owner on backend
            setTheaters(data);
        } catch (error) {
            console.error("Failed to fetch theaters");
        }
    };

    useEffect(() => {
        fetchMyTheaters();
    }, []);

    const handleTheaterSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post("/theaters", theaterForm);
            setMessage("Theater added successfully!");
            setTheaterForm({ name: "", address: "", city: "" });
            fetchMyTheaters();
        } catch (error) {
            setMessage("Failed to add theater.");
        }
    };

    const handleScreenSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post(`/theaters/${screenForm.theaterId}/screens`, {
                name: screenForm.name,
                totalSeats: screenForm.totalSeats,
                layout: { rows: screenForm.rows, cols: screenForm.cols }
            });
            setMessage("Screen added successfully!");
            setScreenForm({ ...screenForm, name: "" });
        } catch (error) {
            setMessage("Failed to add screen.");
        }
    };

    return (
        <div className="owner-dashboard container">
            <header className="dashboard-header">
                <h1>Theatre <span className="logo">Owner</span> Hub</h1>
                <p>Manage your venues and schedule screenings.</p>
            </header>

            {message && <div className="alert-message glass">{message}</div>}

            <div className="dashboard-grid">
                <section className="card glass">
                    <h2>Register New Theater</h2>
                    <form onSubmit={handleTheaterSubmit} className="dashboard-form">
                        <div className="input-group">
                            <label>Theater Name</label>
                            <input value={theaterForm.name} onChange={(e) => setTheaterForm({ ...theaterForm, name: e.target.value })} required />
                        </div>
                        <div className="input-group">
                            <label>City</label>
                            <input value={theaterForm.city} onChange={(e) => setTheaterForm({ ...theaterForm, city: e.target.value })} required />
                        </div>
                        <div className="input-group">
                            <label>Address</label>
                            <input value={theaterForm.address} onChange={(e) => setTheaterForm({ ...theaterForm, address: e.target.value })} required />
                        </div>
                        <button className="btn btn-primary btn-full">Register Venue</button>
                    </form>
                </section>

                <section className="card glass">
                    <h2>Add Screen to Theater</h2>
                    <form onSubmit={handleScreenSubmit} className="dashboard-form">
                        <div className="input-group">
                            <label>Select Theater</label>
                            <select value={screenForm.theaterId} onChange={(e) => setScreenForm({ ...screenForm, theaterId: e.target.value })} required>
                                <option value="">Choose Theater</option>
                                {theaters.map(t => (
                                    <option key={t._id} value={t._id}>{t.name}</option>
                                ))}
                            </select>
                        </div>
                        <div className="input-group">
                            <label>Screen Name</label>
                            <input value={screenForm.name} onChange={(e) => setScreenForm({ ...screenForm, name: e.target.value })} required />
                        </div>
                        <div className="input-grid-small">
                            <div className="input-group">
                                <label>Rows</label>
                                <input type="number" value={screenForm.rows} onChange={(e) => setScreenForm({ ...screenForm, rows: e.target.value })} required />
                            </div>
                            <div className="input-group">
                                <label>Cols</label>
                                <input type="number" value={screenForm.cols} onChange={(e) => setScreenForm({ ...screenForm, cols: e.target.value })} required />
                            </div>
                        </div>
                        <button className="btn btn-primary btn-full">Add Screen</button>
                    </form>
                </section>
            </div>
        </div>
    );
};

export default OwnerDashboard;
