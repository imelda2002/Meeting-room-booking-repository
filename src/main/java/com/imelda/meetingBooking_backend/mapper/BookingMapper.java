package com.imelda.meetingBooking_backend.mapper;

import com.imelda.meetingBooking_backend.dto.BookingDto;
import com.imelda.meetingBooking_backend.entity.Booking;
import com.imelda.meetingBooking_backend.entity.Room;

public class BookingMapper {

    public static BookingDto mapToBookingDto(Booking booking){
        if (booking == null) return null;
        return new BookingDto(
                booking.getBookingId(),
                booking.getRoom(),
                booking.getEmpName(),
                booking.getBookingDate(),
                booking.getStartTime(),
                booking.getEndTime()
        );

    }
    public static Booking maptoBooking(BookingDto bookingDto){
        if (bookingDto == null) return null;

        Booking booking = new Booking();
        booking.setBookingId(bookingDto.getBookingId());
        booking.setEmpName(bookingDto.getEmpName());
        booking.setBookingDate(bookingDto.getBookingDate());
        booking.setStartTime(bookingDto.getStartTime());
        booking.setEndTime(bookingDto.getEndTime());

        if (bookingDto.getRoom() != null) {
            Room room = new Room();
            room.setId(bookingDto.getRoom().getId());
            booking.setRoom(room);
        }
        return booking;

    }
}
