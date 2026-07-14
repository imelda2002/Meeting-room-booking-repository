package com.imelda.meetingBooking_backend.service.implementation;

import com.imelda.meetingBooking_backend.dto.BookingDto;
import com.imelda.meetingBooking_backend.entity.Booking;
import com.imelda.meetingBooking_backend.entity.Room;
import com.imelda.meetingBooking_backend.repository.BookingRepository;
import com.imelda.meetingBooking_backend.repository.RoomRepository;
import com.imelda.meetingBooking_backend.service.BookingService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;

@Service
public class BookingServiceImplementation implements BookingService {

    @Autowired
    private BookingRepository bookingRepository;

    @Autowired
    private RoomRepository roomRepository;




    @Override
    public Booking createBooking(Booking booking) {

        Long id = booking.getRoom().getId();
        Room realRoom = roomRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Room not found with id: " + id));



        if (booking.getEndTime().isBefore(booking.getStartTime()) || booking.getEndTime().equals(booking.getStartTime())) {
            throw new IllegalArgumentException("End time must be after start time.");
        }

        boolean isOverlapping = bookingRepository.existsOverlappingBooking(
                booking.getRoom().getId(),
                booking.getBookingDate(),
                booking.getStartTime(),
                booking.getEndTime()
        );

        if (isOverlapping) {
            throw new IllegalStateException("The room is already booked for this time slot.");
        }
        booking.setRoom(realRoom);
        Booking savedBooking = bookingRepository.save(booking);

        realRoom.setStatus("Booked");
        roomRepository.save(realRoom);

        return savedBooking;

    }

    @Override
    public List<Booking> getAllBookings() {
        return bookingRepository.findAll();
    }

    @Override
    public List<Booking> getBookingsByDate(LocalDate date) {
        return bookingRepository.findByBookingDate(date);
    }

    @Override
    public void cancelBooking(Long bookingId) {
        if (!bookingRepository.existsById(bookingId)) {
            throw new RuntimeException("Booking not found with ID: " + bookingId);
        }
        bookingRepository.deleteById(bookingId);
    }

    @Override
    public boolean isRoomBooked(Long roomId, LocalDate date, LocalTime startTime, LocalTime endTime) {
        return bookingRepository.existsOverlappingBooking(roomId, date, startTime, endTime);
    }
}
