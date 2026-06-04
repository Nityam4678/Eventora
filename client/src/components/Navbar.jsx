import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { FaTicketAlt } from 'react-icons/fa';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/55 backdrop-blur-xl shadow-[0_12px_40px_rgba(0,0,0,0.35)]">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row justify-between items-center py-4 gap-4">
                    <Link to="/" className="text-white text-2xl font-bold flex items-center gap-2 tracking-tight">
                        <FaTicketAlt className="text-cyan-300" /> Eventora
                    </Link>
                    <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
                        <Link to="/" className="text-slate-300 hover:text-cyan-200 transition cursor-pointer">Events</Link>
                        {user ? (
                            <>
                                <Link to={user.role === 'admin' ? '/admin' : '/dashboard'} className="text-slate-300 hover:text-cyan-200 transition">Dashboard</Link>
                                <button onClick={handleLogout} className="glass-button-secondary px-4 py-2 text-sm font-semibold">Logout</button>
                            </>
                        ) : (
                            <>
                                <Link to="/login" className="text-slate-300 hover:text-cyan-200 transition">Login</Link>
                                <Link to="/register" className="glass-button px-4 py-2 font-semibold">Sign Up</Link>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
