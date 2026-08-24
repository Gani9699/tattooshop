package com.inkverse.inkverse_api.controller;

import com.inkverse.inkverse_api.dto.DashboardResponse;
import com.inkverse.inkverse_api.service.DashboardService;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/admin/dashboard")
public class DashboardController {

    private final DashboardService dashboardService;

    public DashboardController(DashboardService dashboardService) {
        this.dashboardService = dashboardService;
    }

    // ADMIN - DASHBOARD SUMMARY
    @GetMapping("/summary")
    public ResponseEntity<DashboardResponse> getDashboardSummary() {

        return ResponseEntity.ok(
                dashboardService.getDashboardSummary()
        );
    }
}