import axios from "axios";

const REST_API_BASE_URL = "http://localhost:8080/api/bookings";
const ROOMS_API_URL="http://localhost:8080/api/rooms";

export const  createBooking =(booking)=> axios.post(REST_API_BASE_URL,booking);

export const bookingService = {
    //Get all bookings 
    getBookings: async (date = '') => {
        const url = date ? `${REST_API_BASE_URL}/filter?date=${date}` : REST_API_BASE_URL;
        const response = await axios.get(url);
        return response.data;
    },

    

    // Cancel a booking
    cancelBooking: async (bookingId) => {
        const response = await axios.delete(`${REST_API_BASE_URL}/${bookingId}`);
        return response.data;
    },

    // Fetch available rooms for selection
    getRooms: async () => {
    const response = await axios.get("http://localhost:8080/api/rooms");
    return response.data;
    },


  checkAvailability: async (roomId, date, startTime, endTime) => {
        
        const response = await axios.get(`${REST_API_BASE_URL}/check`, {
            params: {
                roomId: roomId,
                date: date,
                startTime: startTime,
                endTime: endTime
            }
        });
        
        
        return response.data; 
    }
}