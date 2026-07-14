package com.imelda.meetingBooking_backend.mapper;

import com.imelda.meetingBooking_backend.dto.RoomDto;
import com.imelda.meetingBooking_backend.entity.Room;

public class RoomMapper {
    public static RoomDto mapToRoomDto(Room room) {
        return new RoomDto(
         room.getId(),
         room.getRoomName(),
         room.getCapacity(),
         room.getStatus()

        );
        
    }
    public static Room mapToRoom(RoomDto roomDto) {
        return new Room(
         roomDto.getId(),
         roomDto.getRoomName(),
            roomDto.getCapacity(),
            roomDto.getStatus()
        );
    }
}
