package com.imelda.meetingBooking_backend.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.imelda.meetingBooking_backend.dto.RoomDto;
import com.imelda.meetingBooking_backend.service.RoomService;

import lombok.AllArgsConstructor;


@CrossOrigin(origins = "http://localhost:3000")
@AllArgsConstructor
@RestController
@RequestMapping("/api/rooms")
public class RoomController {
   
    private RoomService roomService;

    // Creating meeting room lana by building create room REST API
   @PostMapping
 public  ResponseEntity<RoomDto> createRoom(@RequestBody RoomDto roomDto){
    RoomDto savedRoom = roomService.createRoom(roomDto);
   return new ResponseEntity<>(savedRoom,HttpStatus.CREATED);

    }

    //view goba check room availability > Build get Room by id REST API 
    @GetMapping("{id}")
    public ResponseEntity<RoomDto> getRoomById(@PathVariable("id") Long id){
        RoomDto roomDto = roomService.getRoomById(id);
        return ResponseEntity.ok(roomDto);
    }

    //Get all rooms REST API >viewing all rooms
    @GetMapping
    public ResponseEntity<List<RoomDto>> getAllRooms(){
        List<RoomDto> rooms = roomService.getAllRooms();
        return ResponseEntity.ok(rooms);
    }
  
    //build update room REST API > for updating room details
    @PutMapping("{id}")
    
    public ResponseEntity<RoomDto> updateRoom(@PathVariable("id") Long id, @RequestBody RoomDto updateRoom){
        RoomDto updatedRoom = roomService.updateRoom(id, updateRoom);
        return ResponseEntity.ok(updatedRoom);
    }

    //build delete room REST API > for deleting room details
    @DeleteMapping("{id}")
    public ResponseEntity<String> deleteRoom(@PathVariable("id") Long id){
     roomService.deleteRoom(id);
        return ResponseEntity.ok("Meeting room  deleted successfully");

    }

  
}
