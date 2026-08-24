package com.inkverse.inkverse_api.controller;

import com.inkverse.inkverse_api.entity.Tattoo;
import com.inkverse.inkverse_api.service.CloudinaryService;
import com.inkverse.inkverse_api.service.TattooService;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.math.BigDecimal;
import java.util.List;

@RestController
@RequestMapping("/api/tattoos")
public class TattooController {

    private final TattooService tattooService;
    private final CloudinaryService cloudinaryService;

    public TattooController(
            TattooService tattooService,
            CloudinaryService cloudinaryService
    ) {
        this.tattooService = tattooService;
        this.cloudinaryService = cloudinaryService;
    }

    // CREATE TATTOO + IMAGE
    
@PostMapping(consumes = "multipart/form-data")
public ResponseEntity<?> createTattoo(
        @RequestParam("name") String name,
        @RequestParam("description") String description,
        @RequestParam("category") String category,
        @RequestParam("price") BigDecimal price,
        @RequestParam("durationMinutes") Integer durationMinutes,
        @RequestPart("file") MultipartFile file
) {

    try {

        String imageUrl = cloudinaryService.uploadImage(file);

        Tattoo tattoo = Tattoo.builder()
        .name(name)
        .description(description)
        .category(category)
        .price(price)
        .durationMinutes(durationMinutes)
        .imageUrl(imageUrl)
        .build();

        Tattoo savedTattoo =
                tattooService.createTattoo(tattoo);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(savedTattoo);

    } catch (Exception e) {

        return ResponseEntity
                .status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(
                    "Tattoo creation failed: "
                    + e.getMessage()
                );
    }
}

    // GET ALL TATTOOS
    @GetMapping
    public ResponseEntity<List<Tattoo>> getAllTattoos() {

        return ResponseEntity.ok(
                tattooService.getAllTattoos()
        );
    }

    // GET TATTOO BY ID
    @GetMapping("/{id}")
    public ResponseEntity<Tattoo> getTattooById(
            @PathVariable Long id
    ) {

        return ResponseEntity.ok(
                tattooService.getTattooById(id)
        );
    }

    // UPDATE TATTOO
    @PutMapping("/{id}")
    public ResponseEntity<Tattoo> updateTattoo(
            @PathVariable Long id,
            @RequestBody Tattoo tattoo
    ) {

        return ResponseEntity.ok(
                tattooService.updateTattoo(id, tattoo)
        );
    }

    // DELETE TATTOO
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteTattoo(
            @PathVariable Long id
    ) {

        tattooService.deleteTattoo(id);

        return ResponseEntity.ok(
                "Tattoo deleted successfully"
        );
    }
}