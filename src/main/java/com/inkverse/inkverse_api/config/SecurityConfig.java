package com.inkverse.inkverse_api.config;

import com.inkverse.inkverse_api.security.JwtAuthenticationFilter;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import org.springframework.http.HttpMethod;

import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;

import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

@Configuration
public class SecurityConfig {

    private final JwtAuthenticationFilter jwtAuthenticationFilter;

    public SecurityConfig(
            JwtAuthenticationFilter jwtAuthenticationFilter
    ) {
        this.jwtAuthenticationFilter = jwtAuthenticationFilter;
    }

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    @Bean
    public SecurityFilterChain securityFilterChain(
            HttpSecurity http
    ) throws Exception {

       http
    .csrf(csrf -> csrf.disable())
    .cors(cors -> {})

                .sessionManagement(session ->
                        session.sessionCreationPolicy(
                                SessionCreationPolicy.STATELESS
                        )
                )

                .authorizeHttpRequests(auth -> auth

                        // Register and login are public
                        .requestMatchers(
                                "/api/auth/register",
                                "/api/auth/login"
                        ).permitAll()

                        // First-time admin setup
                        .requestMatchers(
                                "/api/admin/create"
                        ).permitAll()

                        // Anyone can view tattoos
                        .requestMatchers(
                                HttpMethod.GET,
                                "/api/tattoos/**"
                        ).permitAll()

                        // Only ADMIN can manage tattoos
                        .requestMatchers(
                                HttpMethod.POST,
                                "/api/tattoos"
                        ).hasRole("ADMIN")

                        .requestMatchers(
                                HttpMethod.PUT,
                                "/api/tattoos/**"
                        ).hasRole("ADMIN")

                        .requestMatchers(
                                HttpMethod.DELETE,
                                "/api/tattoos/**"
                        ).hasRole("ADMIN")

                        // Anyone can view artists
                        .requestMatchers(
                                HttpMethod.GET,
                                "/api/artists/**"
                        ).permitAll()

                        // Only ADMIN can create artists
                        .requestMatchers(
                                HttpMethod.POST,
                                "/api/artists"
                        ).hasRole("ADMIN")

                        // Only ADMIN can update artists
                        .requestMatchers(
                                HttpMethod.PUT,
                                "/api/artists/**"
                        ).hasRole("ADMIN")

                        // Only ADMIN can delete artists
                        .requestMatchers(
                                HttpMethod.DELETE,
                                "/api/artists/**"
                        ).hasRole("ADMIN")

                        // Customer can view their own appointments
.requestMatchers(
        org.springframework.http.HttpMethod.GET,
        "/api/appointments/my"
).hasAnyRole("CUSTOMER", "ADMIN")

// Admin can manage appointments
.requestMatchers(
        org.springframework.http.HttpMethod.GET,
        "/api/appointments"
).hasRole("ADMIN")
.requestMatchers(
        org.springframework.http.HttpMethod.PUT,
        "/api/appointments/**"
).hasRole("ADMIN")

.requestMatchers(
        org.springframework.http.HttpMethod.DELETE,
        "/api/appointments/**"
).hasRole("ADMIN")
// Only ADMIN can view all customers
.requestMatchers(
        HttpMethod.GET,
        "/api/users/customers"
).hasRole("ADMIN")
// Only ADMIN can access dashboard
.requestMatchers(
        HttpMethod.GET,
        "/api/admin/dashboard/**"
).hasRole("ADMIN")
                        // Everything else requires authentication
                        .anyRequest().authenticated()
                )

                .addFilterBefore(
                        jwtAuthenticationFilter,
                        UsernamePasswordAuthenticationFilter.class
                );

        return http.build();
    }
}