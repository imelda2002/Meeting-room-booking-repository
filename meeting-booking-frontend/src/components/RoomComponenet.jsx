import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom';

import { createRoom } from '../services/RoomService';
import bgImage from '../assets/background.jpg'; 
const RoomComponent = () => {
    const [roomName, setRoomName] = useState('')
    const [capacity, setCapacity] = useState('')
    const [status, setStatus] = useState('')

     const [error, setError] = useState('')
     const [success, setSuccess] = useState('')
     const [submitting, setSubmitting] = useState(false)

    const navigate = useNavigate();

    

    async function saveRoom(e) {
        e.preventDefault();

        if (!roomName || !capacity || !status ) {
            setError("Please fill out all required fields.");
            return;
        }

        

        setError('');
        setSuccess('');
        setSubmitting(true);

      

        
        const room = {
             roomName: roomName,
             capacity: capacity,
             status: status
                
         };

        try {
            await createRoom(room);
            setSuccess("Room created successfully!");
            setRoomName('')
            setCapacity('')
            setStatus('')

            setTimeout(function () {
                navigate('/rooms');
            }, 1500);

        } catch (err) {
            console.error("API Error encountered:", err);
               console.log("Backend response data:", err.response?.data); // TEMP - remove after debugging
    console.log("Backend response status:", err.response?.status); // TEMP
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
            <br></br>
            <br />

            <div className='row'>
                <div className='card col-md-6 offset-md-3'>
                    <h2 className='text-center'>Create A Room</h2>
                    <div className='card-body'>

                        {error && <div className="alert alert-danger">{error}</div>}
                        {success && <div className="alert alert-success">{success}</div>}

                        <form onSubmit={saveRoom}>
                           <div className='form-group mb-2'>
                                <label className='form-label'>Room Name:</label>
                                <input
                                    type='text'
                                    placeholder='Enter Room Name'
                                    name='roomName'
                                    value={roomName}
                                    className='form-control'
                                    onChange={(e) => setRoomName(e.target.value)}
                                />
                            </div>

                            <div className='form-group mb-2'>
                                <label className='form-label'>Capacity:</label>
                                <input
                                    type='text'
                                    placeholder='Enter room capacity'
                                    name='capacity'
                                    value={capacity}
                                    className='form-control'
                                    onChange={(e) => setCapacity(e.target.value)}
                                />
                            </div>

                             <div className='form-group mb-2'>
                                <label className='form-label'>Room Status:</label>
                                <input
                                    type='text'
                                    placeholder='Enter room status'
                                    name='status'
                                    value={status}
                                    className='form-control'
                                    onChange={(e) => setStatus(e.target.value)}
                                />
                            </div>
             
                            

                            <button type="submit" className='btn btn-success' disabled={submitting}>
                                {submitting ? 'Booking...' : 'Create Room'}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
        </div>
    )
}

export default RoomComponent;