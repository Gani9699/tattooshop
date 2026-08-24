package com.inkverse.inkverse_api.controller;

import com.inkverse.inkverse_api.dto.CustomerResponse;
import com.inkverse.inkverse_api.service.UserService;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/users")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    // GET CURRENT LOGGED-IN USER
    @GetMapping("/me")
    public Map<String, Object> getCurrentUser(
            Authentication authentication
    ) {

        return Map.of(
                "message", "JWT authentication successful",
                "email", authentication.getName(),
                "authorities", authentication.getAuthorities()
        );
    }

    // ADMIN - GET ALL CUSTOMERS
    @GetMapping("/customers")
    public ResponseEntity<List<CustomerResponse>> getAllCustomers() {

        return ResponseEntity.ok(
                userService.getAllCustomers()
        );
    }
}