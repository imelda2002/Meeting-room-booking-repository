# MEETING ROOM BOOKING SYSTEM
This is an application that enables employees to reserve meeting rooms quickly and efficiently.  It allows users to view room availability, book meeting spaces, manage reservations, and prevent scheduling conflicts.  It helps organizations optimize the use of meeting rooms while improving planning, collaboration, and overall workplace productivity.

# PROBLEM STATEMENT
> Struggling To Meet With Colleagues

Many colleagues struggle to hold their
meetings at work because of poor
meeting rooms management. Many
organizations still rely on manual
methods such as emails, phone calls, or
paper-based booking systems to reserve
meeting rooms. This often leads to
scheduling conflicts, double bookings,
and inefficient use of available meeting
spaces.

> Meeting Rooms Management

Employees often lack a centralized
platform to view available meeting
rooms and make reservations. As a
result, booking processes become
time-consuming, communication is
inefficient, and meeting room
availability is difficult to manage
accurately.

# TECHNOLOGY STACK
FRONT END

>React js

>Vite js as a build tool

>Bootstrap css for styling

>javaScript

>NPM as a package manager

>Visual Studio Code IDE for developing

>Axios Http library to make requests
to servers and API endpoints

BACK END

>Spring Boot

>Spring Data JPA

>Intellij IDEA for developing

>Maven as a build tool

>Postman Client to test the REST_APIs

DATABASE

>MySQL

KEY FEATURES
> Adding A Room

Register new meeting
rooms with their details.

> Manage Meeting Rooms

View all available meeting
rooms within the
organization.
> Book A Room

Book a meeting room for a
selected date and time.
> Employee Reservation

Record employee details
and meeting purpose.
> Check Room Availability

Prevent scheduling
conflicts by checking room
availability.
> View Bookings

Display all confirmed
meeting room
reservations.
> Cancelling A Booking

Allow employees to
cancel existing bookings,
freeing the meeting room
for future reservations.
> Error Handling &
Validation

The system validates user
input and displays
meaningful error
messages when invalid
information is entered or
when a booking conflict
occurs.
> Easy-to-Use Interface

A simple and intuitive
interface that enables
employees to perform tasks
quickly and efficiently.

# Database Setup
> To avoid double-bookings, we link  our Rooms table Bookings table.
> CREATE DATABASE IF NOT EXISTS meetingbookingdb;
USE meetingbookingdb;

CREATE TABLE rooms (
    id INT AUTO_INCREMENT PRIMARY KEY,
    room_name VARCHAR(100) NOT NULL,
    capacity INT NOT NULL,
    
);

CREATE TABLE bookings (
    booking_id INT AUTO_INCREMENT PRIMARY KEY,
    empNAme VARCHAR(100) NOT NULL,
    room_id INT,
    start_time DATETIME NOT NULL,
    end_time DATETIME NOT NULL,
   
   FOREIGN KEY (room_id) REFERENCES rooms(id) ON DELETE CASCADE
);


# Backend Setup (Spring Boot)
 > Configure Database Connection : Open src/main/resources/application.properties in the backend project and add the database credentials
 > Running the Backend   : ./mvnw spring-boot:run

# Core API Endpoints
> React frontend will make HTTP requests to these REST endpoints on http://localhost:8080.

    

# Frontend Setup (React)
> npm install axios
> Configure Axios Utility:Create src/api/axios.js.Create a helper file to keep THE API base URL organized in one spot.
> Integrate API calls into the React components to display the database room data.
> npm start 

