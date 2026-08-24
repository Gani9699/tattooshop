package com.inkverse.inkverse_api.controller;

import com.inkverse.inkverse_api.entity.Artist;
import com.inkverse.inkverse_api.service.ArtistService;
import com.inkverse.inkverse_api.service.CloudinaryService;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@RestController
@RequestMapping("/api/artists")
public class ArtistController {

    private final ArtistService artistService;
    private final CloudinaryService cloudinaryService;

    public ArtistController(
            ArtistService artistService,
            CloudinaryService cloudinaryService
    ) {
        this.artistService = artistService;
        this.cloudinaryService = cloudinaryService;
    }

    // ==========================================
    // CREATE ARTIST
    // ==========================================

    @PostMapping(consumes = "multipart/form-data")
    public ResponseEntity<?> createArtist(
            @RequestPart("name") String name,
            @RequestPart("specialization") String specialization,
            @RequestPart("experience") String experience,
            @RequestPart("bio") String bio,
            @RequestPart("file") MultipartFile file
    ) {

        try {

            Integer experienceValue =
                    Integer.parseInt(experience);

            String imageUrl =
                    cloudinaryService.uploadImage(file);

            Artist artist = Artist.builder()
                    .name(name)
                    .specialization(specialization)
                    .experience(experienceValue)
                    .bio(bio)
                    .imageUrl(imageUrl)
                    .available(true)
                    .build();

            Artist savedArtist =
                    artistService.createArtist(artist);

            return ResponseEntity
                    .status(HttpStatus.CREATED)
                    .body(savedArtist);

        } catch (Exception e) {

            return ResponseEntity
                    .status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(
                            "Artist creation failed: "
                            + e.getMessage()
                    );
        }
    }


    // ==========================================
    // GET ALL ARTISTS
    // ==========================================

    @GetMapping
    public ResponseEntity<List<Artist>> getAllArtists() {

        return ResponseEntity.ok(
                artistService.getAllArtists()
        );
    }


    // ==========================================
    // GET ARTIST BY ID
    // ==========================================

    @GetMapping("/{id}")
    public ResponseEntity<Artist> getArtistById(
            @PathVariable Long id
    ) {

        return ResponseEntity.ok(
                artistService.getArtistById(id)
        );
    }


    // ==========================================
    // UPDATE ARTIST
    // ==========================================

   @PutMapping(
        value = "/{id}",
        consumes = "multipart/form-data"
)
public ResponseEntity<?> updateArtist(

        @PathVariable Long id,

        @RequestPart("name") String name,

        @RequestPart("specialization")
        String specialization,

        @RequestPart("experience")
        String experience,

        @RequestPart("bio")
        String bio,

        @RequestPart("available")
        String available,

        @RequestPart(
                value = "file",
                required = false
        )
        MultipartFile file
) {

    try {

        Integer experienceValue =
                Integer.parseInt(experience);

        Boolean availableValue =
                Boolean.parseBoolean(available);

        Artist existingArtist =
                artistService.getArtistById(id);

        existingArtist.setName(name);

        existingArtist.setSpecialization(
                specialization
        );

        existingArtist.setExperience(
                experienceValue
        );

        existingArtist.setBio(bio);

        existingArtist.setAvailable(
                availableValue
        );

        // Keep existing image if no new image is selected
        if (file != null && !file.isEmpty()) {

            String imageUrl =
                    cloudinaryService.uploadImage(file);

            existingArtist.setImageUrl(imageUrl);
        }

        Artist updatedArtist =
                artistService.updateArtist(
                        id,
                        existingArtist
                );

        return ResponseEntity.ok(updatedArtist);

    } catch (Exception e) {

        return ResponseEntity
                .status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(
                        "Artist update failed: "
                        + e.getMessage()
                );
    }
}


    // ==========================================
    // DELETE ARTIST
    // ==========================================

    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteArtist(
            @PathVariable Long id
    ) {

        artistService.deleteArtist(id);

        return ResponseEntity.ok(
                "Artist deleted successfully"
        );
    }
}