package com.inkverse.inkverse_api.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class DashboardResponse {

    private long totalCustomers;
    private long totalArtists;
    private long totalTattoos;
    private long totalAppointments;
}