package com.inkverse.inkverse_api.service;

import com.inkverse.inkverse_api.dto.DashboardResponse;
import com.inkverse.inkverse_api.entity.Role;
import com.inkverse.inkverse_api.repository.AppointmentRepository;
import com.inkverse.inkverse_api.repository.ArtistRepository;
import com.inkverse.inkverse_api.repository.TattooRepository;
import com.inkverse.inkverse_api.repository.UserRepository;

import org.springframework.stereotype.Service;

@Service
public class DashboardService {

    private final UserRepository userRepository;
    private final ArtistRepository artistRepository;
    private final TattooRepository tattooRepository;
    private final AppointmentRepository appointmentRepository;

    public DashboardService(
            UserRepository userRepository,
            ArtistRepository artistRepository,
            TattooRepository tattooRepository,
            AppointmentRepository appointmentRepository
    ) {
        this.userRepository = userRepository;
        this.artistRepository = artistRepository;
        this.tattooRepository = tattooRepository;
        this.appointmentRepository = appointmentRepository;
    }

    public DashboardResponse getDashboardSummary() {

        long totalCustomers = userRepository.findAll()
                .stream()
                .filter(user -> user.getRole() == Role.CUSTOMER)
                .count();

        long totalArtists = artistRepository.count();

        long totalTattoos = tattooRepository.count();

        long totalAppointments = appointmentRepository.count();

        return new DashboardResponse(
                totalCustomers,
                totalArtists,
                totalTattoos,
                totalAppointments
        );
    }
}