package com.inkverse.inkverse_api.repository;

import com.inkverse.inkverse_api.entity.Appointment;
import com.inkverse.inkverse_api.entity.Artist;
import com.inkverse.inkverse_api.entity.User;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface AppointmentRepository extends JpaRepository<Appointment, Long> {

    List<Appointment> findByCustomer(User customer);

    List<Appointment> findByArtistAndAppointmentDate(
            Artist artist,
            LocalDate appointmentDate
    );
}