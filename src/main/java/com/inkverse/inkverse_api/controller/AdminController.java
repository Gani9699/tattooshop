package com.inkverse.inkverse_api.controller;

import com.inkverse.inkverse_api.entity.User;
import com.inkverse.inkverse_api.service.UserService;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/admin")
public class AdminController {

    private final UserService userService;

    public AdminController(UserService userService) {
        this.userService = userService;
    }

    @PostMapping("/create")
    public ResponseEntity<?> createAdmin(
            @RequestParam String email,
            @RequestParam String password,
            @RequestParam String phoneNumber
    ) {

        try {

            User admin = userService.createAdmin(email, password, phoneNumber);

            return ResponseEntity
                    .status(HttpStatus.CREATED)
                    .body("Admin created successfully: " + admin.getEmail());

        } catch (RuntimeException e) {

            return ResponseEntity
                    .badRequest()
                    .body(e.getMessage());
        }
    }
}