package com.inkverse.inkverse_api.controller;

import com.inkverse.inkverse_api.service.CloudinaryService;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.Map;

@RestController
@RequestMapping("/api/upload")
public class UploadController {

    private final CloudinaryService cloudinaryService;

    public UploadController(CloudinaryService cloudinaryService) {
        this.cloudinaryService = cloudinaryService;
    }

    @PostMapping("/image")
    public ResponseEntity<Map<String, String>> uploadImage(
            @RequestParam("file") MultipartFile file
    ) {

        try {
            String imageUrl = cloudinaryService.uploadImage(file);

            return ResponseEntity.ok(
                    Map.of(
                            "message", "Image uploaded successfully",
                            "imageUrl", imageUrl
                    )
            );

        } catch (Exception e) {

            return ResponseEntity
                    .internalServerError()
                    .body(Map.of(
                            "message", "Image upload failed",
                            "error", e.getMessage()
                    ));
        }
    }
}