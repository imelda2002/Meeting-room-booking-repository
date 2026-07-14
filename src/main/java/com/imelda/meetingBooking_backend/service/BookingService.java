package com.imelda.meetingBooking_backend.service;

import com.imelda.meetingBooking_backend.entity.Booking;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;

public interface BookingService {
    Booking createBooking(Booking booking);
    List<Booking> getAllBookings();
    List<Booking> getBookingsByDate(LocalDate date);
    void cancelBooking(Long bookingId);
    boolean isRoomBooked(Long roomId, LocalDate date, LocalTime startTime, LocalTime endTime);

}
