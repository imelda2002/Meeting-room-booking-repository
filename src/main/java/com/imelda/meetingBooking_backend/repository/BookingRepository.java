package com.imelda.meetingBooking_backend.repository;

import com.imelda.meetingBooking_backend.entity.Booking;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;

@Repository
public interface BookingRepository   extends JpaRepository<Booking, Long> {
    //filtering the bookinggs bt date
    List<Booking> findByBookingDate(LocalDate bookingDate);

    //checking for double booking
    @Query("SELECT COUNT(b) > 0 FROM Booking b WHERE b.room.id = :id " +
            "AND b.bookingDate = :bookingDate " +
            "AND (:startTime < b.endTime AND :endTime > b.startTime)")
    boolean existsOverlappingBooking(
            @Param("id") Long id,
            @Param("bookingDate") LocalDate bookingDate,
            @Param("startTime") LocalTime startTime,
            @Param("endTime") LocalTime endTime
    );
}
