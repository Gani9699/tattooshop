package com.inkverse.inkverse_api.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;

@Getter
@AllArgsConstructor
public class AvailabilityResponse {

    private Long artistId;
    private LocalDate date;
    private List<LocalTime> availableSlots;
}