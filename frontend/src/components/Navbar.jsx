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
        <nav className="navbar glass">
            <div className="container nav-content">
                <Link to="/" className="logo">BookYourShow</Link>
                <ul className="nav-links">
                    {user ? (
                        <>
                            {user.role === "admin" && (
                                <li><Link to="/admin" className="nav-link">Admin</Link></li>
                            )}
                            {user.role === "Theatre Owner" && (
                                <li><Link to="/owner" className="nav-link">Owner</Link></li>
                            )}
                            <li><span className="user-name">Hi, {user.name}</span></li>
                            <li><button onClick={handleLogout} className="btn btn-primary btn-sm">Logout</button></li>
                        </>
                    ) : (
                        <>
                            <li><Link to="/login" className="nav-link">Login</Link></li>
                            <li><Link to="/register" className="btn btn-primary btn-sm">Join Now</Link></li>
                        </>
                    )}
                </ul>
            </div>
        </nav>
    );
};

export default Navbar;
