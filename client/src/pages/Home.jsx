import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/axios';
import { FaCalendarAlt, FaMapMarkerAlt, FaSearch, FaRegClock, FaTicketAlt, FaShieldAlt } from 'react-icons/fa';

const Home = () => {
    const [events, setEvents] = useState([]);
    const [search, setSearch] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const timeoutId = setTimeout(() => {
            fetchEvents();
        }, 400); // 400ms debounce
        return () => clearTimeout(timeoutId);
    }, [search]);

    const fetchEvents = async () => {
        try {
            const { data } = await api.get(`/events?search=${search}`);
            setEvents(data);
        } catch (error) {
            console.error('Error fetching events:', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex flex-col min-h-screen text-slate-100">
            {/* Hero Section */}
            <div className="relative glass-card rounded-[2rem] overflow-hidden mb-12 shadow-[0_24px_80px_rgba(0,0,0,0.45)]">
                <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_top,rgba(125,211,252,0.22),transparent_36%),radial-gradient(circle_at_bottom_right,rgba(168,85,247,0.22),transparent_28%)]"></div>
                <div className="absolute inset-0 opacity-35 bg-[url('https://images.unsplash.com/photo-1459749411175-04bf5292ceea?q=80&w=3000&auto=format&fit=crop')] bg-cover bg-center mix-blend-screen"></div>
                <div className="absolute inset-0 bg-gradient-to-b from-slate-950/40 via-slate-950/72 to-slate-950"></div>
                <div className="relative p-10 md:p-20 text-center flex flex-col items-center z-10">
                    <span className="glass-badge text-cyan-100 px-4 py-1.5 rounded-full text-xs font-bold tracking-[0.35em] uppercase mb-6">Welcome to Eventora</span>
                    <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight tracking-tight drop-shadow-lg page-heading">
                        Find Your Next <br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-200 via-sky-100 to-violet-300">Unforgettable</span> Experience
                    </h1>
                    <p className="text-slate-300 text-lg md:text-xl mb-10 max-w-2xl mx-auto font-light leading-relaxed">
                        Discover the best tech conferences, late-night music festivals, and hands-on workshops happening directly in your area. Secure your spot today.
                    </p>

                    <div className="w-full max-w-2xl mx-auto relative flex items-center shadow-2xl group">
                        <FaSearch className="absolute left-6 text-slate-400 text-xl group-focus-within:text-cyan-200 transition-colors" />
                        <input
                            type="text"
                            placeholder="Search events by title..."
                            className="glass-input w-full pl-16 pr-6 py-5 rounded-full text-lg font-medium"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>
                </div>
            </div>

            {/* Why Choose Us / Features row */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16 px-4">
                <div className="glass-card p-8 rounded-[1.75rem] flex flex-col items-center text-center hover:-translate-y-1 transition duration-300">
                    <div className="w-16 h-16 bg-gradient-to-br from-cyan-400/30 to-blue-500/30 text-white rounded-2xl flex items-center justify-center text-2xl mb-6 shadow-lg shadow-cyan-500/10 border border-white/10">
                        <FaRegClock />
                    </div>
                    <h3 className="text-xl font-bold text-slate-100 mb-3">Fast Booking</h3>
                    <p className="text-slate-300 text-sm leading-relaxed">Secure your tickets instantly with our fast streamlined booking infrastructure built for speed.</p>
                </div>
                <div className="glass-card p-8 rounded-[1.75rem] flex flex-col items-center text-center hover:-translate-y-1 transition duration-300">
                    <div className="w-16 h-16 bg-gradient-to-br from-violet-400/30 to-fuchsia-500/30 text-white rounded-2xl flex items-center justify-center text-2xl mb-6 shadow-lg shadow-violet-500/10 border border-white/10">
                        <FaTicketAlt />
                    </div>
                    <h3 className="text-xl font-bold text-slate-100 mb-3">Seamless Access</h3>
                    <p className="text-slate-300 text-sm leading-relaxed">Download tickets instantly or manage them right from your personal dashboard with easily.</p>
                </div>
                <div className="glass-card p-8 rounded-[1.75rem] flex flex-col items-center text-center hover:-translate-y-1 transition duration-300">
                    <div className="w-16 h-16 bg-gradient-to-br from-emerald-400/30 to-cyan-500/30 text-white rounded-2xl flex items-center justify-center text-2xl mb-6 shadow-lg shadow-emerald-500/10 border border-white/10">
                        <FaShieldAlt />
                    </div>
                    <h3 className="text-xl font-bold text-slate-100 mb-3">Secure Platform</h3>
                    <p className="text-slate-300 text-sm leading-relaxed">All transactions and registrations are bounded by cutting-edge security and 2FA OTP tech.</p>
                </div>
            </div>

            <div className="flex items-center justify-between mb-8 px-2 border-b border-white/10 pb-4">
                <h2 className="text-3xl font-extrabold page-heading">Upcoming Events</h2>
                <div className="text-slate-400 font-medium">{events.length} results found</div>
            </div>

            {loading ? (
                <div className="text-center py-20 text-xl font-semibold text-slate-300">Loading events...</div>
            ) : events.length === 0 ? (
                <div className="text-center py-20 text-xl text-slate-400">No events found matching your search.</div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {events.map(event => (
                        <div key={event._id} className="glass-card rounded-[1.75rem] overflow-hidden transition flex flex-col hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
                            <div className="h-48 bg-slate-900/60 overflow-hidden relative">
                                {event.image ? (
                                    <img src={event.image} alt={event.title} className="w-full h-full object-cover" />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center bg-slate-900/70 text-slate-300 font-bold text-2xl">
                                        {event.category || 'Event'}
                                    </div>
                                )}
                                <div className="absolute top-4 right-4 glass-badge px-3 py-1 rounded-full text-sm font-bold shadow-sm">
                                    {event.ticketPrice === 0 ? <span className="text-emerald-300">FREE</span> : <span className="text-slate-100">₹{event.ticketPrice}</span>}
                                </div>
                            </div>
                            <div className="p-6 flex-grow flex flex-col">
                                <div className="text-xs font-bold text-cyan-200 uppercase tracking-[0.32em] mb-2">{event.category}</div>
                                <h2 className="text-xl font-bold text-slate-50 mb-3">{event.title}</h2>
                                <div className="flex flex-col gap-2 mb-4 text-slate-300 text-sm">
                                    <div className="flex items-center gap-2">
                                        <FaCalendarAlt className="text-slate-400" />
                                        <span>{new Date(event.date).toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <FaMapMarkerAlt className="text-slate-400" />
                                        <span>{event.location}</span>
                                    </div>
                                </div>
                                <div className="mt-auto">
                                    <div className="w-full bg-white/10 rounded-full h-2 mb-2 overflow-hidden">
                                        <div className="bg-gradient-to-r from-cyan-400 to-violet-500 h-2 rounded-full" style={{ width: `${(event.availableSeats / event.totalSeats) * 100}%` }}></div>
                                    </div>
                                    <p className="text-xs text-slate-400 mb-4">{event.availableSeats} of {event.totalSeats} seats remaining</p>
                                    <Link to={`/events/${event._id}`} className="block w-full text-center glass-button py-2 font-semibold">
                                        View Details
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Footer Section */}
            <footer className="mt-auto pt-16 pb-8 border-t border-white/10 text-center">
                <div className="flex justify-center items-center gap-2 mb-4">
                    <FaTicketAlt className="text-cyan-200 text-2xl" />
                    <span className="text-xl font-bold page-heading">Eventora</span>
                </div>
                <p className="text-slate-400 text-sm mb-6 max-w-md mx-auto">
                    The simplest, most dynamic way to manage, discover, and host world-class events in your local city. Let's make memories together.
                </p>
                <div className="text-xs text-slate-500 font-medium uppercase tracking-wider">
                    &copy; {new Date().getFullYear()} Eventora Platform. All rights reserved.
                </div>
            </footer>
        </div>
    );
};

export default Home;
