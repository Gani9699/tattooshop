package com.inkverse.inkverse_api.service;

import com.inkverse.inkverse_api.entity.Appointment;
import com.inkverse.inkverse_api.entity.AppointmentStatus;
import com.inkverse.inkverse_api.entity.Artist;
import com.inkverse.inkverse_api.entity.Tattoo;
import com.inkverse.inkverse_api.entity.User;
import com.inkverse.inkverse_api.repository.AppointmentRepository;
import com.inkverse.inkverse_api.repository.ArtistRepository;
import com.inkverse.inkverse_api.repository.TattooRepository;
import com.inkverse.inkverse_api.repository.UserRepository;

import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;

@Service
public class AppointmentService {

    private final AppointmentRepository appointmentRepository;
    private final UserRepository userRepository;
    private final ArtistRepository artistRepository;
    private final TattooRepository tattooRepository;

    public AppointmentService(
            AppointmentRepository appointmentRepository,
            UserRepository userRepository,
            ArtistRepository artistRepository,
            TattooRepository tattooRepository
    ) {
        this.appointmentRepository = appointmentRepository;
        this.userRepository = userRepository;
        this.artistRepository = artistRepository;
        this.tattooRepository = tattooRepository;
    }

  

    // Create appointment
   public Appointment createAppointment(
        String customerEmail,
        Long artistId,
        Long tattooId,
        LocalDate appointmentDate,
        LocalTime appointmentTime,
        String notes
) {

    // ==============================
    // 1. PREVENT PAST APPOINTMENTS
    // ==============================

    LocalDate today = LocalDate.now();
    LocalTime now = LocalTime.now();

    if (appointmentDate.isBefore(today)) {
        throw new RuntimeException(
                "Cannot book an appointment for a past date"
        );
    }

    if (appointmentDate.isEqual(today)
            && appointmentTime.isBefore(now)) {

        throw new RuntimeException(
                "Cannot book an appointment for a past time"
        );
    }


    // ==============================
    // 2. FIND CUSTOMER
    // ==============================

    User customer = userRepository.findByEmail(customerEmail)
            .orElseThrow(() ->
                    new RuntimeException("Customer not found")
            );


    // ==============================
    // 3. FIND ARTIST
    // ==============================

    Artist artist = artistRepository.findById(artistId)
            .orElseThrow(() ->
                    new RuntimeException("Artist not found")
            );


    // ==============================
    // 4. CHECK ARTIST AVAILABILITY
    // ==============================

    if (!artist.getAvailable()) {
        throw new RuntimeException(
                "Artist is currently unavailable"
        );
    }


    // ==============================
    // 5. FIND TATTOO
    // ==============================

    Tattoo tattoo = tattooRepository.findById(tattooId)
            .orElseThrow(() ->
                    new RuntimeException("Tattoo not found")
            );


    // ==============================
    // 6. GET TATTOO DURATION
    // ==============================

    int durationMinutes =
            tattoo.getDurationMinutes();

    if (durationMinutes <= 0) {
        throw new RuntimeException(
                "Tattoo duration is not configured"
        );
    }


    // ==============================
    // 7. WORKING HOURS
    // ==============================

    LocalTime startTime =
            LocalTime.of(10, 0);

    LocalTime endTime =
            LocalTime.of(18, 0);


    // Appointment must start during working hours

    if (appointmentTime.isBefore(startTime)
            || appointmentTime.isAfter(endTime)) {

        throw new RuntimeException(
                "Appointment must be between 10:00 AM and 6:00 PM"
        );
    }


    // ==============================
    // 8. CALCULATE NEW APPOINTMENT END
    // ==============================

    LocalTime newAppointmentEnd =
            appointmentTime.plusMinutes(
                    durationMinutes
            );


    // Tattoo must finish before closing

    if (newAppointmentEnd.isAfter(endTime)) {

        throw new RuntimeException(
                "This tattoo cannot be completed before closing time"
        );
    }


    // ==============================
    // 9. GET EXISTING APPOINTMENTS
    // ==============================

    List<Appointment> existingAppointments =
            appointmentRepository
                    .findByArtistAndAppointmentDate(
                            artist,
                            appointmentDate
                    );


    // ==============================
    // 10. CHECK OVERLAPPING APPOINTMENTS
    // ==============================

    for (Appointment existing : existingAppointments) {

        // Rejected appointments don't block the artist

        if (existing.getStatus()
                == AppointmentStatus.REJECTED) {

            continue;
        }


        LocalTime existingStart =
                existing.getAppointmentTime();


        Tattoo existingTattoo =
                existing.getTattoo();


        int existingDuration =
                existingTattoo.getDurationMinutes();


        LocalTime existingEnd =
                existingStart.plusMinutes(
                        existingDuration
                );


        /*
         * Check overlap
         *
         * New appointment:
         *
         *       |---------|
         *
         * Existing:
         *
         *           |---------|
         *
         * If they overlap -> reject booking
         */

        boolean overlaps =
                appointmentTime.isBefore(existingEnd)
                && newAppointmentEnd.isAfter(
                        existingStart
                );


        if (overlaps) {

            throw new RuntimeException(
                    "Artist is not available during this time. " +
                    "Please select another available time."
            );
        }
    }


    // ==============================
    // 11. CREATE APPOINTMENT
    // ==============================

    Appointment appointment =
            Appointment.builder()
                    .customer(customer)
                    .artist(artist)
                    .tattoo(tattoo)
                    .appointmentDate(
                            appointmentDate
                    )
                    .appointmentTime(
                            appointmentTime
                    )
                    .status(
                            AppointmentStatus.PENDING
                    )
                    .notes(notes)
                    .build();


    // ==============================
    // 12. SAVE
    // ==============================

    return appointmentRepository.save(
            appointment
    );
}
// GET ALL APPOINTMENTS
public List<Appointment> getAllAppointments() {

    return appointmentRepository.findAll();
}
// GET APPOINTMENT BY ID
public Appointment getAppointmentById(Long id) {

    return appointmentRepository.findById(id)
            .orElseThrow(() ->
                    new RuntimeException(
                            "Appointment not found with id: " + id
                    )
            );
}
    // UPDATE APPOINTMENT
    public Appointment updateAppointment(
            Long id,
            Appointment updatedAppointment
    ) {

        Appointment existingAppointment =
                getAppointmentById(id);

        existingAppointment.setAppointmentDate(
                updatedAppointment.getAppointmentDate()
        );

        existingAppointment.setAppointmentTime(
                updatedAppointment.getAppointmentTime()
        );

        existingAppointment.setStatus(
                updatedAppointment.getStatus()
        );

        existingAppointment.setNotes(
                updatedAppointment.getNotes()
        );

        return appointmentRepository.save(existingAppointment);
    }

    // DELETE APPOINTMENT
    public void deleteAppointment(Long id) {

        Appointment appointment =
                getAppointmentById(id);

        appointmentRepository.delete(appointment);
    }
    // CONFIRM APPOINTMENT
public Appointment confirmAppointment(Long id) {

    Appointment appointment = getAppointmentById(id);

    appointment.setStatus(AppointmentStatus.CONFIRMED);

    return appointmentRepository.save(appointment);
}

// REJECT APPOINTMENT
public Appointment rejectAppointment(Long id) {

    Appointment appointment = getAppointmentById(id);

    appointment.setStatus(AppointmentStatus.REJECTED);

    return appointmentRepository.save(appointment);
}
public List<Appointment> getMyAppointments(String customerEmail) {

    User customer = userRepository.findByEmail(customerEmail)
            .orElseThrow(() ->
                    new RuntimeException("Customer not found")
            );

    return appointmentRepository.findByCustomer(customer);
}
public List<LocalTime> getAvailableSlots(
        Long artistId,
        Long tattooId,
        LocalDate appointmentDate
) {

    Artist artist = artistRepository.findById(artistId)
            .orElseThrow(() ->
                    new RuntimeException("Artist not found")
            );

    if (!artist.getAvailable()) {
        throw new RuntimeException(
                "Artist is currently unavailable"
        );
    }

    Tattoo tattoo = tattooRepository.findById(tattooId)
            .orElseThrow(() ->
                    new RuntimeException("Tattoo not found")
            );

    int durationMinutes = tattoo.getDurationMinutes();

    if (durationMinutes <= 0) {
        throw new RuntimeException(
                "Tattoo duration is not configured"
        );
    }

    List<Appointment> appointments =
            appointmentRepository.findByArtistAndAppointmentDate(
                    artist,
                    appointmentDate
            );

    List<LocalTime> slots = new java.util.ArrayList<>();

    LocalDate today = LocalDate.now();
    LocalTime now = LocalTime.now();

    // Working hours: 10:00 AM - 6:00 PM
    LocalTime startTime = LocalTime.of(10, 0);
    LocalTime endTime = LocalTime.of(18, 0);

    // Check every hour as a possible starting time
 for (
        LocalTime time = startTime;
        !time.isAfter(endTime);
        time = time.plusMinutes(30)
) {

        // Don't show past times for today
        if (
                appointmentDate.isEqual(today)
                && !time.isAfter(now)
        ) {
            continue;
        }

        // Calculate when this tattoo would finish
        LocalTime newAppointmentEnd =
                time.plusMinutes(durationMinutes);

        // Tattoo must finish before closing time
        if (newAppointmentEnd.isAfter(endTime)) {
            continue;
        }

        boolean available = true;

        for (Appointment appointment : appointments) {

            // Rejected appointments don't block the slot
            if (
                    appointment.getStatus()
                            == AppointmentStatus.REJECTED
            ) {
                continue;
            }

            LocalTime existingStart =
                    appointment.getAppointmentTime();

            Tattoo existingTattoo =
                    appointment.getTattoo();

            int existingDuration =
                    existingTattoo.getDurationMinutes();

            LocalTime existingEnd =
                    existingStart.plusMinutes(
                            existingDuration
                    );

            /*
             * Check whether the new appointment
             * overlaps the existing appointment.
             *
             * New:      |---------|
             * Existing:     |---------|
             *
             * If they overlap -> unavailable
             */

            boolean overlaps =
                    time.isBefore(existingEnd)
                    && newAppointmentEnd.isAfter(
                            existingStart
                    );

            if (overlaps) {
                available = false;
                break;
            }
        }

        if (available) {
            slots.add(time);
        }
    }

    return slots;
}
}