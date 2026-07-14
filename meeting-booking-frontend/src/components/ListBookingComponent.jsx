import React, { useEffect, useState } from 'react';
import { bookingService } from '../services/bookingService';
import bgImage from '../assets/background.jpg'; 


const ListBookingComponent = () => {
    const [bookings, setBookings] = useState([]);
    const [filterDate, setFilterDate] = useState('');
    const [errorMessage, setErrorMessage] = useState('');

    const loadBookings = async () => {
        try {
            const data = await bookingService.getBookings(filterDate);
            setBookings(data);
            setErrorMessage('');
        } catch (error) {
            setErrorMessage("Failed to load bookings.");
        }
    };

    useEffect(() => {
        loadBookings();
    }, [filterDate]);

    const handleCancel = async (id) => {
        if (window.confirm("Are you sure you want to cancel this booking?")) {
            try {
                await bookingService.cancelBooking(id);
                loadBookings();
            } catch (error) {
                alert("Could not cancel booking.");
            }
        }
    };

    return (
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
        <div className="card shadow p-4">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2>Meeting Room Bookings</h2>
                <div className="d-flex align-items-center">
                    <label className="me-2 fw-bold text-secondary">Filter by Date:</label>
                    <input
                        type="date"
                        className="form-control"
                        value={filterDate}
                        onChange={(e) => setFilterDate(e.target.value)}
                    />
                </div>
            </div>

            {errorMessage && <div className="alert alert-danger">{errorMessage}</div>}

            <table className="table table-striped table-hover align-middle">
                <thead className="table-dark">
                    <tr>
                        <th>Booking id</th>
                        <th>Room Name</th>
                        <th>Capacity</th>
                        <th>Room Id</th>
                        <th>Employee Name</th>
                        <th>Date</th>
                        <th>Start Time</th>
                        <th>End Time</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {bookings.length === 0 ? (
                        <tr><td colSpan="9" className="text-center py-4 text-muted">No bookings found.</td></tr>
                    ) : (
                        bookings.map(booking => (
                            <tr key={booking.bookingId}>
                                <td>{booking.bookingId}</td>
                                <td><strong>{booking.room?.roomName || `Room ID: ${booking.room?.id}`}</strong></td>
                                <td>{booking.room?.capacity}</td>
                                <td>{booking.room?.id}</td>
                                <td>{booking.empName}</td>
                                <td>{booking.bookingDate}</td>
                                <td>{booking.startTime}</td>
                                <td>{booking.endTime}</td>
                                <td>
                                    <button className="btn btn-danger btn-sm" onClick={() => handleCancel(booking.bookingId)}>Cancel</button>
                                </td>
                            </tr>
                        ))
                    )}
                </tbody>
            </table>
        </div>
        </div>
    );
};

export default ListBookingComponent;