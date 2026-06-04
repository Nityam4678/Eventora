import React from 'react';
import { Link } from 'react-router-dom';
import { FaTimesCircle } from 'react-icons/fa';

const PaymentFailed = () => {
    return (
        <div className="min-h-[70vh] flex flex-col items-center justify-center p-4">
            <div className="glass-card p-10 rounded-[2rem] max-w-md w-full text-center border-t border-red-400/30 transform transition-all hover:-translate-y-1">
                <FaTimesCircle className="text-red-300 text-7xl mx-auto mb-6 drop-shadow-sm" />
                <h1 className="text-4xl font-black page-heading mb-4">Booking Failed</h1>
                <p className="text-slate-300 mb-8 text-lg">We couldn't process your payment. Please ensure your payment details are correct and try again.</p>
                <div className="space-y-4">
                    <Link to="/" className="block w-full glass-button font-bold py-4 px-6">
                        Return to Events
                    </Link>
                    <Link to="/dashboard" className="block w-full glass-button-secondary font-bold py-4 px-6">
                        Go to Dashboard
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default PaymentFailed;
