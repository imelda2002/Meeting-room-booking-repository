import axios from "axios";

const REST_API_BASE_URL='http://localhost:8080/api/rooms';

export const ListRooms =()=> axios.get(REST_API_BASE_URL);
 
export const  createRoom =(room)=> axios.post(REST_API_BASE_URL,room);




