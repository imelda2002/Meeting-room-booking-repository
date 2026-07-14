import React from 'react';
import { useNavigate } from 'react-router-dom';
import logo from '../assets/logo.jpeg';

import bgImage from '../assets/background.jpg'; 

const LandingPageComponent = () => {
    const navigate = useNavigate();

    return (
        /* 🏆 Step 2: Added full-screen dynamic CSS styling directly to the container */
        <div 
            className="container-fluid min-vh-100 d-flex flex-column justify-content-center align-items-center py-5"
            style={{
                backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.55), rgba(0, 0, 0, 0.55)), url(${bgImage})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat',
                backgroundAttachment: 'fixed'
            }}
        >
            <div className="container text-center">
                <div className="row justify-content-center">
                    
                    <div className="col-md-8 card shadow-lg p-5 border-0 rounded-4 bg-white">
                        
                        
                        <h1 className="display-4 fw-bold text-dark mb-3">
                            Meeting Room Booking System
                        </h1>
                        
                        <p className="lead text-secondary mb-5">
                            Simplifying meeting room reservations with a fast, reliable, and user-friendly booking experience.
                        </p>

                        <div className="d-grid gap-3 d-sm-flex justify-content-sm-center">
                            <button 
                                className="btn btn-primary btn-lg px-4 gap-3 rounded-pill shadow-sm"
                                onClick={() => navigate('/book-room')}
                            >
                                Book a Room
                            </button>
                            <button 
                                className="btn btn-outline-secondary btn-lg px-4 rounded-pill"
                                onClick={() => navigate('/bookings')}
                            >
                                View All Bookings
                            </button>
                        </div>
                    </div>
                </div>
                
                
                <div className="row mt-5 pt-4 text-start justify-content-center">
                    <div className="col-md-4 mb-3">
                        <div className="p-3 border-0 rounded-3 bg-white shadow-sm h-100">
                            <h5 className="fw-bold text-primary">  Bookings</h5>
                            <p className="small text-muted mb-0">Book available meeting rooms with real-time slot conflict monitoring checks.</p>
                        </div>
                    </div>
                    <div className="col-md-4 mb-3">
                        <div className="p-3 border-0 rounded-3 bg-white shadow-sm h-100">
                            <h5 className="fw-bold text-primary">Capacity Tracking</h5>
                            <p className="small text-muted mb-0">Filter and choose physical spaces matching the size constraints of your guest lists.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LandingPageComponent;