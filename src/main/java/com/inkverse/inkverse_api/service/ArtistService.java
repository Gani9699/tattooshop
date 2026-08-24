package com.inkverse.inkverse_api.service;

import com.inkverse.inkverse_api.entity.Artist;
import com.inkverse.inkverse_api.repository.ArtistRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class ArtistService {

    private final ArtistRepository artistRepository;

    public ArtistService(ArtistRepository artistRepository) {
        this.artistRepository = artistRepository;
    }

    public Artist createArtist(Artist artist) {
        artist.setCreatedAt(LocalDateTime.now());

        if (artist.getAvailable() == null) {
            artist.setAvailable(true);
        }

        return artistRepository.save(artist);
    }

    public List<Artist> getAllArtists() {
        return artistRepository.findAll();
    }

    public Artist getArtistById(Long id) {
        return artistRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Artist not found"));
    }

    public Artist updateArtist(Long id, Artist updatedArtist) {

        Artist artist = getArtistById(id);

        artist.setName(updatedArtist.getName());
        artist.setSpecialization(updatedArtist.getSpecialization());
        artist.setExperience(updatedArtist.getExperience());
        artist.setBio(updatedArtist.getBio());
        artist.setImageUrl(updatedArtist.getImageUrl());
        artist.setAvailable(updatedArtist.getAvailable());

        return artistRepository.save(artist);
    }

    public void deleteArtist(Long id) {
        Artist artist = getArtistById(id);
        artistRepository.delete(artist);
    }
}