package com.examly.springapp.controller;

import com.examly.springapp.model.Interaction;
import com.examly.springapp.model.InteractionStatus;
import com.examly.springapp.model.InteractionType;
import com.examly.springapp.repository.InteractionRepository;
import com.examly.springapp.service.InteractionService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/interactions")
public class InteractionController {

    @Autowired
    private InteractionRepository interactionRepository;
    @Autowired
    private InteractionService interactionService;
   
    // CREATE (Only ADMIN & SALE_REP)
    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN','SALE_REP')")
    public ResponseEntity<Interaction> createInteraction(@RequestBody Interaction interaction) {
        return ResponseEntity.ok(interactionRepository.save(interaction));
    }


    // READ ALL (ADMIN & ANALYST can view all)
    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN','ANALYST')")
    public ResponseEntity<List<Interaction>> getAllInteractions() {
        return ResponseEntity.ok(interactionRepository.findAll());
    }

    // READ ONE (ADMIN & ANALYST)
    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN','ANALYST')")
    public ResponseEntity<Interaction> getInteractionById(@PathVariable Long id) {
        return interactionRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // UPDATE (Only ADMIN can update interaction status/description/etc.)
    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Interaction> updateInteraction(@PathVariable Long id, @RequestBody Interaction interaction) {
        return interactionRepository.findById(id)
                .map(existing -> {
                    existing.setCustomerId(interaction.getCustomerId());
                    existing.setInteractionType(interaction.getInteractionType());
                    existing.setInteractionDate(interaction.getInteractionDate());
                    existing.setDescription(interaction.getDescription());
                    existing.setStatus(interaction.getStatus());
                    return ResponseEntity.ok(interactionRepository.save(existing));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    // DELETE (Only ADMIN)
    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> deleteInteraction(@PathVariable Long id) {
        if (!interactionRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        interactionRepository.deleteById(id);
        return ResponseEntity.ok().build();
    }

    // SEARCH by Status
    @GetMapping("/search/status")
    @PreAuthorize("hasAnyRole('ADMIN','ANALYST')")
    public ResponseEntity<List<Interaction>> searchByStatus(@RequestParam InteractionStatus status) {
        List<Interaction> interactions = interactionService.searchByStatus(status);
        return ResponseEntity.ok(interactions);
    }

    // SEARCH by Type
    @GetMapping("/search/type")
    @PreAuthorize("hasAnyRole('ADMIN','ANALYST')")
    public ResponseEntity<List<Interaction>> searchByType(@RequestParam InteractionType type) {
        List<Interaction> interactions = interactionService.searchByType(type);
        return ResponseEntity.ok(interactions);
    }
}
