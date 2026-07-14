package com.imelda.meetingBooking_backend.controller;

import com.imelda.meetingBooking_backend.dto.BookingDto;

import com.imelda.meetingBooking_backend.entity.Booking;
import com.imelda.meetingBooking_backend.entity.Room;
import com.imelda.meetingBooking_backend.mapper.BookingMapper;
import com.imelda.meetingBooking_backend.service.BookingService;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;

@RestController
@RequestMapping("/api/bookings")
@CrossOrigin(origins = "http://localhost:3000")
public class BookingController {


    private  BookingService bookingService;

    public BookingController(BookingService bookingService) {
        this.bookingService = bookingService;
    }

    @PostMapping
    public  ResponseEntity<?> createBooking( @RequestBody BookingDto bookingDto){
      try {
          Booking booking = BookingMapper.maptoBooking(bookingDto);
          booking.setBookingDate(bookingDto.getBookingDate());
          booking.setStartTime(bookingDto.getStartTime());
          booking.setEndTime(bookingDto.getEndTime());

          if (bookingDto.getRoom() != null) {
              Room room = new Room();
              room.setId(bookingDto.getRoom().getId());
              booking.setRoom(room);
          }

          Booking savedBooking = bookingService.createBooking(booking);

          return new ResponseEntity<>(BookingMapper.mapToBookingDto(savedBooking), HttpStatus.CREATED);


      } catch (IllegalArgumentException | IllegalStateException e) {
          return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(e.getMessage());
      } catch (Exception e) {
          return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("An unexpected error occurred.");
      }
      }

    @GetMapping
    public ResponseEntity<List<BookingDto>> getAllBookings() {
        List<Booking> bookings = bookingService.getAllBookings();

        List<BookingDto> dtos = bookings.stream()
                .map(BookingMapper::mapToBookingDto)
                .toList();

        return ResponseEntity.ok(dtos);
    }

    @GetMapping("/filter")
    public ResponseEntity<List<BookingDto>> getBookingsByDate(
            @RequestParam("date") @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date) {
        List<Booking> bookings = bookingService.getBookingsByDate(date);

        List<BookingDto> dtos = bookings.stream()
                .map(BookingMapper::mapToBookingDto)
                .toList();

        return ResponseEntity.ok(dtos);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> cancelBooking(@PathVariable("id") Long bookingId) {
        try {
            bookingService.cancelBooking(bookingId);
            return ResponseEntity.ok("Booking cancelled successfully.");
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(e.getMessage());
        }
    }

    @GetMapping("/check")
    public ResponseEntity<Boolean> checkAvailability(
            @RequestParam("roomId") Long roomId,
            @RequestParam("date") @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date,
            @RequestParam("startTime") @DateTimeFormat(iso = DateTimeFormat.ISO.TIME) LocalTime startTime,
            @RequestParam("endTime") @DateTimeFormat(iso = DateTimeFormat.ISO.TIME) LocalTime endTime) {

        // Call your service logic.
        // It should return true if a booking overlapping this time exists (meaning it is BOOKED),
        // and false if the room is free (meaning it is AVAILABLE).
        boolean isBooked = bookingService.isRoomBooked(roomId, date, startTime, endTime);

        return ResponseEntity.ok(isBooked);
    }




}
