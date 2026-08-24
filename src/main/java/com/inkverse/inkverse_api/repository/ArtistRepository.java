package com.inkverse.inkverse_api.repository;

import com.inkverse.inkverse_api.entity.Artist;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ArtistRepository extends JpaRepository<Artist, Long> {
}