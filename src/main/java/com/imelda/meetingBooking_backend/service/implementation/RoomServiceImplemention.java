package com.imelda.meetingBooking_backend.service.implementation;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;

import com.imelda.meetingBooking_backend.dto.RoomDto;
import com.imelda.meetingBooking_backend.entity.Room;
import com.imelda.meetingBooking_backend.exception.ResourceException;
import com.imelda.meetingBooking_backend.mapper.RoomMapper;
import com.imelda.meetingBooking_backend.repository.RoomRepository;
import com.imelda.meetingBooking_backend.service.RoomService;

import lombok.AllArgsConstructor;


@Service
@AllArgsConstructor
public class RoomServiceImplemention implements RoomService {
 
    private RoomRepository roomRepository;


    @Override 
    public RoomDto createRoom(RoomDto roomDto) {
        Room room = RoomMapper.mapToRoom(roomDto);
         Room savedRoom = roomRepository.save(room);
          
        return RoomMapper.mapToRoomDto(savedRoom);
   
}


    @Override
    public RoomDto getRoomById(Long id) {
        Room room = roomRepository.findById(id)
                .orElseThrow(() ->
                 new ResourceException("Room not found with id: " + id));
        return RoomMapper.mapToRoomDto(room);
    }


    @Override
    public List<RoomDto> getAllRooms() {
        List<Room> rooms = roomRepository.findAll();
        return rooms.stream().map((room)-> RoomMapper.mapToRoomDto(room)).collect(Collectors.toList());
    }


    @Override
    public RoomDto updateRoom(Long id, RoomDto updateRoom) {
        Room room = roomRepository.findById(id)
                .orElseThrow(() ->
                 new ResourceException("Room not found with id: " + id));
    
        room.setRoomName(updateRoom.getRoomName());
        room.setCapacity(updateRoom.getCapacity());
        room.setStatus(updateRoom.getStatus());

        Room updatedRoomObj= roomRepository.save(room);

        return RoomMapper.mapToRoomDto(updatedRoomObj);
    }


    @Override
    public void deleteRoom(Long id) {
        Room room = roomRepository.findById(id)
                .orElseThrow(() ->
                 new ResourceException("Room not found with id: " + id));

        roomRepository.deleteById(id);
    }
}
