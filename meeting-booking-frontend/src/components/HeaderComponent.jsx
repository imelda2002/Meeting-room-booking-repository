import React from 'react'; 
import { Link } from 'react-router-dom';
import logo from '../assets/logo.jpeg'

const HeaderComponent = () => {
  return (
  <header>
     <nav className="navbar navbar-expand-md navbar-dark bg-dark px-3">
        <Link className='navbar-brand d-flex align-items-center gap-2' to='/'>
                    <img 
                        src={logo} 
                        alt="Logo" 
                        className="rounded"
                        style={{ 
                            height: '40px', 
                            width: '40px', 
                            objectFit: 'cover' 
                        }} 
                    />
                    
                </Link>

        <Link className="navbar-brand" to="/">Meeting Room </Link>
        <div className="navbar-nav ms-auto">
          <Link className="nav-link" to="/rooms">Rooms</Link>
          <Link className="nav-link" to="/book-room">Book a Room</Link>
          <Link className="nav-link" to="/bookings">View Bookings</Link>
          
        </div>
      </nav>
    </header>
  )
}

export default HeaderComponent;