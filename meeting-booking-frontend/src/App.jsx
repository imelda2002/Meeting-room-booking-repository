

import './App.css'
import HeaderComponent from './components/HeaderComponent.jsx';
import ListRoomComponet from "./components/ListRoomComponet.jsx";
import FooterComponent from './components/FooterComponent.jsx';
import {BrowserRouter,Route,Routes} from 'react-router-dom';
import RoomComponenet from './components/RoomComponenet.jsx';
import ListBookingComponent from './components/ListBookingComponent.jsx';
import BookRoomComponent from './components/BookRoomComponent.jsx';

import LandingPageComponent from './components/LandingPageComponent.jsx';


function App() {
return (
    <>
    <BrowserRouter>
    <div className="d-flex flex-column min-vh-100">
      <HeaderComponent />
     
     
      <main className="flex-fill">
        <Routes>
          <Route path="/" element={<LandingPageComponent />} />
          
           <Route path='/rooms' element ={<ListRoomComponet />}></Route>
           
           
           <Route path='/add-room' element={<RoomComponenet/>}></Route>

            <Route path='/book-room' element={<BookRoomComponent />} />

           <Route path='/bookings' element={<ListBookingComponent />} />
        </Routes>
       
      </main>
      
     
      <div className="mt-auto">
        <FooterComponent />
      </div>
    </div>
    </BrowserRouter>
       
    </>
  )
}

export default App
