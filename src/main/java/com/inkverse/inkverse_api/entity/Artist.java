package com.inkverse.inkverse_api.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "artists")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Artist {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false)
    private String specialization;

    @Column(nullable = false)
    private Integer experience;

    @Column(length = 1000)
    private String bio;

    @Column(name = "image_url")
    private String imageUrl;

    @Column(nullable = false)
    private Boolean available;

    @Column(name = "created_at")
    private LocalDateTime createdAt;
}