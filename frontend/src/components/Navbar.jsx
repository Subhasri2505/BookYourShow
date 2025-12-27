import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import AuthContext from "../context/AuthContext";

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    return (
        <nav className="navbar container">
            <Link to="/" className="logo">BookMyShow Clone</Link>
            <ul>
                {user ? (
                    <>
                        {user.role === "admin" && (
                            <li><Link to="/admin">Admin Dashboard</Link></li>
                        )}
                        <li><span>Welcome, {user.name}</span></li>
                        <li><button onClick={handleLogout} className="btn btn-primary" style={{ padding: "5px 10px", fontSize: "0.9rem" }}>Logout</button></li>
                    </>
                ) : (
                    <>
                        <li><Link to="/login">Login</Link></li>
                        <li><Link to="/register">Register</Link></li>
                    </>
                )}
            </ul>
        </nav>
    );
};

export default Navbar;
