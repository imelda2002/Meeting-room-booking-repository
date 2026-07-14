import React, { useState, useEffect } from 'react'
import { ListRooms } from '../services/RoomService'
import { bookingService } from '../services/bookingService';
import { useNavigate, useLocation } from 'react-router-dom'
import bgImage from '../assets/background.jpg'; 

const ListRoomComponet = () => {

    
    const [rooms, setRooms] = useState([])
    const [availability, setAvailability] = useState({}) 
    const [checkDate, setCheckDate] = useState('')
    const [checkStart, setCheckStart] = useState('')
    const [checkEnd, setCheckEnd] = useState('')
    const [checking, setChecking] = useState(false)
    const [checkError, setCheckError] = useState('')
    const [successMessage, setSuccessMessage] = useState('')
    const [hasSearched, setHasSearched] = useState(false)
    const [showOnlyAvailable, setShowOnlyAvailable] = useState(false)

   
    const [activeTab, setActiveTab] = useState('list'); 
    const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]); // Defaults to today
    const [matrixAvailability, setMatrixAvailability] = useState({});
    const [loadingMatrix, setLoadingMatrix] = useState(false);

    
    const timeSlots = ["08:00", "09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00"];

    const navigator = useNavigate();
    const location = useLocation();

    
    useEffect(() => {
        ListRooms().then((response) => {
            setRooms(response.data);
        }).catch((error) => { console.error(error); })

        if (location.state && location.state.message) {
            setSuccessMessage(location.state.message);
            window.history.replaceState({}, document.title);
            const timer = setTimeout(() => setSuccessMessage(''), 5000);
            return () => clearTimeout(timer);
        }
    }, [location])

useEffect(() => {
    if (rooms.length === 0 || activeTab !== 'matrix') return;

    const fetchMatrixAvailability = async () => {
        setLoadingMatrix(true);
        
        
        const tempMap = {};
        rooms.forEach(room => {
            tempMap[room.id] = {};
        });

        try {
            
            const promises = [];

            rooms.forEach(room => {
                timeSlots.forEach(time => {
                    const [hours, minutes] = time.split(':');
                    const endHours = parseInt(hours) + 1;
                    const endTime = `${endHours < 10 ? '0' + endHours : endHours}:${minutes}:00`;
                    const startTime = `${time}:00`;

                    let formattedDate = selectedDate;
                     if (selectedDate.includes('/')) {
                      const [mm, dd, yyyy] = selectedDate.split('/');
                     formattedDate = `${yyyy}-${mm}-${dd}`; 
                      }

                    const promise = bookingService.checkAvailability(
                        room.id, 
                        formattedDate, 
                        startTime, 
                        endTime
                    )
                    .then(isBooked => {
                        tempMap[room.id][time] = isBooked ? 'Booked' : 'Available';
                    })
                    .catch(err => {
                       
                        console.error(`Error checking room ${room.id} at ${time}:`, err);
                        tempMap[room.id][time] = 'Unknown';
                    });

                    promises.push(promise);
                });
            });

            
            await Promise.all(promises);
            
            
            setMatrixAvailability({ ...tempMap });
        } catch (globalErr) {
            console.error("Global matrix fetching error:", globalErr);
        } finally {
            setLoadingMatrix(false);
        }
    };

    fetchMatrixAvailability();
}, [rooms, selectedDate, activeTab]);

    function addNewRoom() {
        navigator('/add-room')
    }

    
    async function checkAllRoomsAvailability(e) {
        e.preventDefault();

        if (!checkDate || !checkStart || !checkEnd) {
            setCheckError("Please select a date, start time, and end time.");
            return;
        }

        if (checkStart >= checkEnd) {
            setCheckError("End time must be after start time.");
            return;
        }

        setCheckError('');
        setChecking(true);

        const formattedStart = checkStart.length === 5 ? `${checkStart}:00` : checkStart;
        const formattedEnd = checkEnd.length === 5 ? `${checkEnd}:00` : checkEnd;

        try {
            const results = await Promise.all(
                rooms.map(room =>
                    bookingService.checkAvailability(room.id, checkDate, formattedStart, formattedEnd)
                        .then(isBooked => ({ id: room.id, isBooked }))
                        .catch(() => ({ id: room.id, isBooked: null })) 
                )
            );

            const availabilityMap = {};
            results.forEach(r => { availabilityMap[r.id] = r.isBooked; });
            setAvailability(availabilityMap);
            setHasSearched(true); 

        } catch (error) {
            console.error("Availability check failed:", error);
            setCheckError("Could not check availability. Please try again.");
        } finally {
            setChecking(false);
        }
    }

    function renderAvailability(roomId) {
        if (!(roomId in availability)) {
            return <span className="badge bg-secondary">Not checked</span>;
        }
        const isBooked = availability[roomId];
        if (isBooked === null) {
            return <span className="badge bg-warning text-dark">Unknown</span>;
        }
        return isBooked
            ? <span className="badge bg-danger">Booked</span>
            : <span className="badge bg-success">Available</span>;
    }

    const displayedRooms = rooms.filter(room => {
        if (!showOnlyAvailable) return true; 
        return room.id in availability && availability[room.id] === false;
    });

    return (
        <div
            className="container-fluid min-vh-100 d-flex flex-column align-items-stretch py-5"
            style={{
                backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.55), rgba(0, 0, 0, 0.55)), url(${bgImage})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat',
                backgroundAttachment: 'fixed'
            }}
        >
            <div className='container pb-5'>
                <h2 className="text-white mb-4" style={{ textShadow: '1px 1px 4px rgba(0,0,0,0.6)' }}>
                    Meeting Room Management
                </h2>
                
                {successMessage && (
                    <div className="alert alert-success alert-dismissible fade show mb-4" role="alert">
                        <strong>Success!</strong> {successMessage}
                        <button type="button" className="btn-close" onClick={() => setSuccessMessage('')} aria-label="Close"></button>
                    </div>
                )}

                <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
                    
                    <ul className="nav nav-pills bg-light p-1 rounded-pill shadow-sm">
                        <li className="nav-item">
                            <button 
                                className={`nav-link rounded-pill px-4 ${activeTab === 'list' ? 'active btn-primary' : 'text-secondary'}`}
                                onClick={() => setActiveTab('list')}
                            >
                                Rooms Directory
                            </button>
                        </li>
                        <li className="nav-item">
                            <button 
                                className={`nav-link rounded-pill px-4 ${activeTab === 'matrix' ? 'active btn-primary' : 'text-secondary'}`}
                                onClick={() => setActiveTab('matrix')}
                            >
                                Daily Schedule Matrix
                            </button>
                        </li>
                    </ul>

                    <button className='btn btn-primary btn-md rounded-pill shadow' onClick={addNewRoom}>
                        + Create Room
                    </button>
                </div>

                
                {activeTab === 'list' && (
                    <>
                       
                        <div className="card shadow border-0 p-4 mb-4 rounded-3">
                            <h5 className="fw-bold mb-3">Check availability for a custom time slot</h5>
                            {checkError && <div className="alert alert-danger py-2">{checkError}</div>}
                            <form onSubmit={checkAllRoomsAvailability} className="row g-3 align-items-end">
                                <div className="col-md-3">
                                    <label className="form-label fw-semibold">Date</label>
                                    <input
                                        type="date"
                                        className="form-control"
                                        value={checkDate}
                                        onChange={(e) => setCheckDate(e.target.value)}
                                    />
                                </div>
                                <div className="col-md-3">
                                    <label className="form-label fw-semibold">Start Time</label>
                                    <input
                                        type="time"
                                        className="form-control"
                                        value={checkStart}
                                        onChange={(e) => setCheckStart(e.target.value)}
                                    />
                                </div>
                                <div className="col-md-3">
                                    <label className="form-label fw-semibold">End Time</label>
                                    <input
                                        type="time"
                                        className="form-control"
                                        value={checkEnd}
                                        onChange={(e) => setCheckEnd(e.target.value)}
                                    />
                                </div>
                                <div className="col-md-3">
                                    <button type="submit" className="btn btn-outline-primary w-100" disabled={checking}>
                                        {checking ? 'Checking...' : 'Check Availability'}
                                    </button>
                                </div>
                            </form>

                            {hasSearched && (
                                <div className="form-check form-switch mt-3 pt-2 border-top">
                                    <input 
                                        className="form-check-input" 
                                        type="checkbox" 
                                        id="availabilityFilterToggle"
                                        checked={showOnlyAvailable}
                                        onChange={(e) => setShowOnlyAvailable(e.target.checked)}
                                    />
                                    <label className="form-check-label text-secondary fw-semibold" htmlFor="availabilityFilterToggle">
                                        Hide booked and unchecked rooms (Show only available slots)
                                    </label>
                                </div>
                            )}
                        </div>

                       
                        <div className="card shadow border-0 p-4 rounded-3 bg-white">
                            <div className="table-responsive">
                                <table className='table table-hover table-striped table-bordered mb-0'>
                                    <thead className="table-dark">
                                        <tr>
                                            <th>ID</th>
                                            <th>Room Name</th>
                                            <th>Capacity</th>
                                            
                                            
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {displayedRooms.length > 0 ? (
                                            displayedRooms.map((room) =>
                                                <tr key={room.id}>
                                                    <td className="fw-bold">{room.id}</td>
                                                    <td>{room.roomName}</td>
                                                    <td>{room.capacity}</td>
                                                    
                                                   
                                                </tr>
                                            )
                                        ) : (
                                            <tr>
                                                <td colSpan="5" className="text-center py-4 text-muted">
                                                    No rooms found matching your availability parameters.
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </>
                )}

               
                {activeTab === 'matrix' && (
                    <>
                        
                        <div className="card shadow border-0 p-4 mb-4 rounded-3">
                            <div className="row align-items-center">
                                <div className="col-md-4">
                                    <label className="form-label fw-bold">Select Schedule Date</label>
                                    <input 
                                        type="date" 
                                        className="form-control" 
                                        value={selectedDate} 
                                        onChange={(e) => setSelectedDate(e.target.value)} 
                                    />
                                </div>
                                <div className="col-md-8 text-md-end mt-3 mt-md-0">
                                    {loadingMatrix && (
                                        <div className="spinner-border text-primary" role="status">
                                            <span className="visually-hidden">Refreshing grid...</span>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>

                       
                        <div className="card shadow border-0 p-4 rounded-3 bg-white">
                            <div className="table-responsive">
                                <table className="table table-striped table-bordered align-middle text-center mb-0">
                                    <thead className="table-dark">
                                        <tr>
                                            <th className="text-start">Room Details</th>
                                            {timeSlots.map(slot => (
                                                <th key={slot}>{slot} - {parseInt(slot.split(':')[0])+2}:00</th>
                                            ))}
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {rooms.length > 0 ? (
                                            rooms.map((room) => (
                                                <tr key={room.id}>
                                                    <td className="text-start fw-bold">
                                                        {room.roomName} 
                                                        <div className="text-muted small fw-normal">Cap: {room.capacity} pax</div>
                                                    </td>
                                                    {timeSlots.map(slot => {
                                                        const status = matrixAvailability[room.id]?.[slot];
                                                        
                                                        let badgeClass = "bg-secondary";
                                                        if (status === "Available") badgeClass = "bg-success";
                                                        if (status === "Booked") badgeClass = "bg-danger";
                                                        if (status === "Unknown") badgeClass = "bg-warning text-dark";

                                                        return (
                                                            <td key={slot}>
                                                                <span className={`badge px-3 py-2 ${badgeClass}`}>
                                                                    {status || 'Checking...'}
                                                                </span>
                                                            </td>
                                                        );
                                                    })}
                                                </tr>
                                            ))
                                        ) : (
                                            <tr>
                                                <td colSpan={timeSlots.length + 1} className="text-center text-muted py-4">
                                                    No rooms registered in the system.
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </>
                )}
            </div>
        </div>
    )
}

export default ListRoomComponet;