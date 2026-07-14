package com.imelda.meetingBooking_backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;


import com.imelda.meetingBooking_backend.entity.Room;

public interface RoomRepository extends JpaRepository<Room, Long> {


}
