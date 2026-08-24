package com.inkverse.inkverse_api.service;

import com.inkverse.inkverse_api.entity.Tattoo;
import com.inkverse.inkverse_api.repository.TattooRepository;

import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TattooService {

    private final TattooRepository tattooRepository;

    public TattooService(TattooRepository tattooRepository) {
        this.tattooRepository = tattooRepository;
    }

    // ==============================
    // CREATE TATTOO
    // ==============================

    public Tattoo createTattoo(Tattoo tattoo) {
        return tattooRepository.save(tattoo);
    }


    // ==============================
    // GET ALL TATTOOS
    // ==============================

    public List<Tattoo> getAllTattoos() {
        return tattooRepository.findAll();
    }


    // ==============================
    // GET TATTOO BY ID
    // ==============================

    public Tattoo getTattooById(Long id) {

        return tattooRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Tattoo not found with id: " + id
                        )
                );
    }


    // ==============================
    // UPDATE TATTOO
    // ==============================

    public Tattoo updateTattoo(
            Long id,
            Tattoo updatedTattoo
    ) {

        Tattoo existingTattoo =
                getTattooById(id);


        existingTattoo.setName(
                updatedTattoo.getName()
        );

        existingTattoo.setDescription(
                updatedTattoo.getDescription()
        );

        existingTattoo.setCategory(
                updatedTattoo.getCategory()
        );

        existingTattoo.setPrice(
                updatedTattoo.getPrice()
        );

        existingTattoo.setDurationMinutes(
                updatedTattoo.getDurationMinutes()
        );


        // Update image only if a new image URL
        // has been provided

        if (updatedTattoo.getImageUrl() != null
                && !updatedTattoo.getImageUrl().isBlank()) {

            existingTattoo.setImageUrl(
                    updatedTattoo.getImageUrl()
            );
        }


        return tattooRepository.save(
                existingTattoo
        );
    }


    // ==============================
    // DELETE TATTOO
    // ==============================

    public void deleteTattoo(Long id) {

        Tattoo tattoo =
                getTattooById(id);

        tattooRepository.delete(tattoo);
    }
}