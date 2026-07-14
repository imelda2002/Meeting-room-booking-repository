import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom';
import { createBooking, bookingService } from '../services/bookingService';
import bgImage from '../assets/background.jpg'; 
const BookRoomComponent = () => {
    const [rooms, setRooms] = useState([]);
    const [id, setId] = useState('')
    const [empName, setEmpName] = useState('')
    const [bookingDate, setBookingDate] = useState('')
    const [startTime, setStartTime] = useState('')
    const [endTime, setEndTime] = useState('')

    const [error, setError] = useState('')
    const [success, setSuccess] = useState('')
    const [submitting, setSubmitting] = useState(false)

    const navigate = useNavigate();

    
    useEffect(() => {
        async function loadRooms() {
            try {
                const data = await bookingService.getRooms();
                setRooms(data);
            } catch (err) {
                console.error("Failed to load rooms:", err);
            }
        }
        loadRooms();
    }, []);

    async function saveBooking(e) {
        e.preventDefault();

        if (!id || !empName || !bookingDate || !startTime || !endTime) {
            setError("Please fill out all required fields.");
            return;
        }

        if (startTime >= endTime) {
            setError("The end time must be after the start time.");
            return;
        }

        setError('');
        setSuccess('');
        setSubmitting(true);

        const formattedStartTime = startTime.length === 5 ? `${startTime}:00` : startTime;
        const formattedEndTime = endTime.length === 5 ? `${endTime}:00` : endTime;

        
        const booking = {
             empName: empName,
                room: {
                  id: parseInt(id) 
                 },
                  bookingDate: bookingDate,
                 startTime: formattedStartTime,
                endTime: formattedEndTime
         };

        try {
            await createBooking(booking);
            setSuccess("Room booked successfully!");

            setId('');
            setEmpName('');
            setBookingDate('');
            setStartTime('');
            setEndTime('');

            setTimeout(function () {
                navigate('/bookings');
            }, 1500);

        } catch (err) {
            console.error("API Error encountered:", err);
               console.log("Backend response data:", err.response?.data); 
    console.log("Backend response status:", err.response?.status); 
            if (err.response && err.response.data) {
                setError(typeof err.response.data === 'string' ? err.response.data : "Validation failed.");
            } else {
                setError("An unexpected server error occurred.");
            }
        } finally {
            setSubmitting(false);
        }
    }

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
        <div className='container'>
            <br />
            <div className='row'>
                <div className='card col-md-6 offset-md-3'>
                    <h2 className='text-center'>Book A Room</h2>
                    <div className='card-body'>

                        {error && <div className="alert alert-danger">{error}</div>}
                        {success && <div className="alert alert-success">{success}</div>}

                        <form onSubmit={saveBooking}>
                            <div className='form-group mb-2'>
                                <label className='form-label'>Meeting Room:</label>
                                <select
                                    className='form-control'
                                    value={id}
                                    onChange={(e) => setId(e.target.value)}
                                    required
                                >
                                    <option value="">-- Select a room --</option>
                                    {rooms.map(room => (
                                        <option key={room.id} value={room.id}>
                                            {room.roomName} (capacity: {room.capacity})
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className='form-group mb-2'>
                                <label className='form-label'>Employee Name:</label>
                                <input
                                    type='text'
                                    placeholder='Enter Employee Name'
                                    name='empName'
                                    value={empName}
                                    className='form-control'
                                    onChange={(e) => setEmpName(e.target.value)}
                                />
                            </div>

                            <div className="mb-3">
                                <label className="form-label fw-bold">Booking Date</label>
                                <input type="date" className="form-control" value={bookingDate} onChange={(e) => setBookingDate(e.target.value)} required />
                            </div>

                            <div className="row">
                               
                                <div className="col mb-3">
                                    <label className="form-label fw-bold">Start Time</label>
                                    <input type="time" className="form-control" value={startTime} onChange={(e) => setStartTime(e.target.value)} required />
                                </div>

                                
                                <div className="col mb-3">
                                    <label className="form-label fw-bold">End Time</label>
                                    <input type="time" className="form-control" value={endTime} onChange={(e) => setEndTime(e.target.value)} required />
                                </div>
                            </div>

                            <button type="submit" className='btn btn-success' disabled={submitting}>
                                {submitting ? 'Booking...' : 'Confirm Booking'}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
        </div>
    )
}

export default BookRoomComponent;