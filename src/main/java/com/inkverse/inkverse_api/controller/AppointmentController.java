package com.inkverse.inkverse_api.controller;

import com.inkverse.inkverse_api.dto.AvailabilityResponse;
import com.inkverse.inkverse_api.entity.Appointment;
import com.inkverse.inkverse_api.service.AppointmentService;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import org.springframework.security.core.Authentication;

import java.time.LocalDate;
import java.time.LocalTime;

@RestController
@RequestMapping("/api/appointments")
public class AppointmentController {

    private final AppointmentService appointmentService;

    public AppointmentController(
            AppointmentService appointmentService
    ) {
        this.appointmentService = appointmentService;
    }
    // CREATE APPOINTMENT
@PostMapping
public ResponseEntity<?> createAppointment(
        @RequestParam Long artistId,
        @RequestParam Long tattooId,
        @RequestParam LocalDate appointmentDate,
        @RequestParam LocalTime appointmentTime,
        @RequestParam(required = false) String notes,
        Authentication authentication
) {

    try {

        String customerEmail = authentication.getName();

        Appointment appointment =
                appointmentService.createAppointment(
                        customerEmail,
                        artistId,
                        tattooId,
                        appointmentDate,
                        appointmentTime,
                        notes
                );

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(appointment);

    } catch (Exception e) {

        return ResponseEntity
                .badRequest()
                .body(e.getMessage());
    }
}

    // GET ALL APPOINTMENTS
    @GetMapping
    public ResponseEntity<List<Appointment>> getAllAppointments() {

        return ResponseEntity.ok(
                appointmentService.getAllAppointments()
        );
    }

    // GET APPOINTMENT BY ID
    @GetMapping("/{id}")
    public ResponseEntity<Appointment> getAppointmentById(
            @PathVariable Long id
    ) {

        return ResponseEntity.ok(
                appointmentService.getAppointmentById(id)
        );
    }

    // UPDATE APPOINTMENT
    @PutMapping("/{id}")
    public ResponseEntity<Appointment> updateAppointment(
            @PathVariable Long id,
            @RequestBody Appointment appointment
    ) {

        return ResponseEntity.ok(
                appointmentService.updateAppointment(
                        id,
                        appointment
                )
        );
    }

    // DELETE APPOINTMENT
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteAppointment(
            @PathVariable Long id
    ) {

        appointmentService.deleteAppointment(id);

        return ResponseEntity.ok(
                "Appointment deleted successfully"
        );
    }
    // CONFIRM APPOINTMENT - ADMIN
@PutMapping("/{id}/confirm")
public ResponseEntity<Appointment> confirmAppointment(
        @PathVariable Long id
) {

    return ResponseEntity.ok(
            appointmentService.confirmAppointment(id)
    );
}

// REJECT APPOINTMENT - ADMIN
@PutMapping("/{id}/reject")
public ResponseEntity<Appointment> rejectAppointment(
        @PathVariable Long id
) {

    return ResponseEntity.ok(
            appointmentService.rejectAppointment(id)
    );
}
// CUSTOMER - GET MY APPOINTMENTS
@GetMapping("/my")
public ResponseEntity<List<Appointment>> getMyAppointments(
        Authentication authentication
) {

    String customerEmail = authentication.getName();

    return ResponseEntity.ok(
            appointmentService.getMyAppointments(customerEmail)
    );
}
@GetMapping("/availability")
public ResponseEntity<AvailabilityResponse> getAvailableSlots(
        @RequestParam Long artistId,
        @RequestParam Long tattooId,
        @RequestParam LocalDate date
) {

    List<LocalTime> slots =
            appointmentService.getAvailableSlots(
                    artistId,
                    tattooId,
                    date
            );

    AvailabilityResponse response =
            new AvailabilityResponse(
                    artistId,
                    date,
                    slots
            );

    return ResponseEntity.ok(response);
}
}