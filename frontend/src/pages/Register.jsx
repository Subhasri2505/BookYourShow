import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import AuthContext from "../context/AuthContext";

const Register = () => {
    const [formData, setFormData] = useState({ name: "", email: "", password: "", role: "user" });
    const [error, setError] = useState("");
    const { register } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        try {
            await register(formData.name, formData.email, formData.password, formData.role);
            navigate("/");
        } catch (err) {
            setError(err.response?.data?.message || "Registration failed");
        }
    };

    return (
        <div className="auth-page container">
            <div className="auth-card glass card">
                <div className="auth-header">
                    <h2>Create <span className="logo">Account</span></h2>
                    <p>Join the community and start booking your experiences.</p>
                </div>
                {error && <div className="alert-message glass error-alert">{error}</div>}
                <form onSubmit={handleSubmit} className="auth-form">
                    <div className="input-group">
                        <label>Full Name</label>
                        <input
                            type="text"
                            name="name"
                            placeholder="John Doe"
                            value={formData.name}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className="input-group">
                        <label>Email Address</label>
                        <input
                            type="email"
                            name="email"
                            placeholder="name@example.com"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className="input-group">
                        <label>Password</label>
                        <input
                            type="password"
                            name="password"
                            placeholder="Minimum 6 characters"
                            value={formData.password}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className="input-group">
                        <label>Join As</label>
                        <select
                            name="role"
                            className="glass"
                            value={formData.role}
                            onChange={handleChange}
                        >
                            <option value="user">User - I want to book tickets</option>
                            <option value="Theatre Owner">Theatre Owner - I want to list shows</option>
                        </select>
                    </div>

                    <button type="submit" className="btn btn-primary btn-full btn-lg">
                        Create Account
                    </button>
                </form>
                <div className="auth-footer">
                    <p>Already have an account? <a href="/login">Sign In</a></p>
                </div>
            </div>
        </div>
    );
};

export default Register;
