import React from 'react';
import { Link } from 'react-router-dom';
import { FaCheckCircle } from 'react-icons/fa';

const PaymentSuccess = () => {
    return (
        <div className="min-h-[70vh] flex flex-col items-center justify-center p-4">
            <div className="glass-card p-10 rounded-[2rem] max-w-md w-full text-center border-t border-emerald-400/30 transform transition-all hover:-translate-y-1">
                <FaCheckCircle className="text-emerald-300 text-7xl mx-auto mb-6 drop-shadow-sm" />
                <h1 className="text-4xl font-black page-heading mb-4">Booking Confirmed!</h1>
                <p className="text-slate-300 mb-8 text-lg">Your ticket has been booked successfully. A confirmation email has been sent to your registered email address.</p>
                <div className="space-y-4">
                    <Link to="/dashboard" className="block w-full glass-button font-bold py-4 px-6">
                        View My Tickets
                    </Link>
                    <Link to="/" className="block w-full glass-button-secondary font-bold py-4 px-6">
                        Discover More Events
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default PaymentSuccess;
