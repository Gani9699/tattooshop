package com.inkverse.inkverse_api.repository;

import com.inkverse.inkverse_api.entity.User;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Long> {

    Optional<User> findByEmail(String email);

    boolean existsByEmail(String email);

    boolean existsByRole(com.inkverse.inkverse_api.entity.Role role);
}