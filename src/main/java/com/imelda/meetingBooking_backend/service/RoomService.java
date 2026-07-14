package com.imelda.meetingBooking_backend.service;

import java.util.List;

import com.imelda.meetingBooking_backend.dto.RoomDto;

public interface RoomService {
    RoomDto createRoom(RoomDto roomDto);

    RoomDto getRoomById(Long id);
    List<RoomDto> getAllRooms();
    RoomDto updateRoom(Long id, RoomDto updateRoom);
      
    void deleteRoom(Long id);
}
