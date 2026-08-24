package com.inkverse.inkverse_api.repository;

import com.inkverse.inkverse_api.entity.Tattoo;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface TattooRepository extends JpaRepository<Tattoo, Long> {
}