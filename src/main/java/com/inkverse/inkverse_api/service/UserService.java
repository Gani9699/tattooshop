package com.inkverse.inkverse_api.service;

import com.inkverse.inkverse_api.dto.RegisterRequest;
import com.inkverse.inkverse_api.entity.Role;
import com.inkverse.inkverse_api.entity.User;
import com.inkverse.inkverse_api.repository.UserRepository;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import com.inkverse.inkverse_api.dto.CustomerResponse;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class UserService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public UserService(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder
    ) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    public User registerUser(RegisterRequest request) {

        if (userRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Email already registered");
        }

        User user = User.builder()
                .firstName(request.getFirstName())
                .lastName(request.getLastName())
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .phoneNumber(request.getPhoneNumber())
                .role(Role.CUSTOMER)
                .createdAt(LocalDateTime.now())
                .build();

        return userRepository.save(user);
    }

    public User authenticateUser(String email, String password) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new RuntimeException("Invalid email or password")
                );

        if (!passwordEncoder.matches(password, user.getPassword())) {
            throw new RuntimeException("Invalid email or password");
        }

        return user;
    }
   public User createAdmin(
        String email,
        String password,
        String phoneNumber
) {

    if (userRepository.existsByRole(Role.ADMIN)) {
        throw new RuntimeException("Admin account already exists");
    }

    if (userRepository.existsByEmail(email)) {
        throw new RuntimeException("Email already registered");
    }

    User admin = User.builder()
            .firstName("Admin")
            .lastName("InkVerse")
            .email(email)
            .password(passwordEncoder.encode(password))
            .phoneNumber(phoneNumber)
            .role(Role.ADMIN)
            .createdAt(LocalDateTime.now())
            .build();

    return userRepository.save(admin);
}
// GET ALL CUSTOMERS
public List<CustomerResponse> getAllCustomers() {

    return userRepository.findAll()
            .stream()
            .filter(user -> user.getRole() == Role.CUSTOMER)
            .map(user -> new CustomerResponse(
                    user.getId(),
                    user.getFirstName(),
                    user.getLastName(),
                    user.getEmail(),
                    user.getPhoneNumber(),
                    user.getRole().name()
            ))
            .toList();
}
}