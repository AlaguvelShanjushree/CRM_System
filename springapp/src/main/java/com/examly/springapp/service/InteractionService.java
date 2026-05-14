package com.examly.springapp.service;

import com.examly.springapp.model.Interaction;
import com.examly.springapp.model.InteractionStatus;
import com.examly.springapp.model.InteractionType;
import com.examly.springapp.repository.InteractionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class InteractionService {

  @Autowired
  private InteractionRepository interactionRepository;

  public Interaction createInteraction(Interaction interaction) {
    return interactionRepository.save(interaction);
  }

  public List<Interaction> getInteractionsByCustomerId(Long customerId) {
    List<Interaction> interactions = interactionRepository.findByCustomerId(customerId);
    if (interactions.isEmpty()) {
      throw new IllegalArgumentException("Customer with id " + customerId + " not found or no interactions.");
    }
    return interactions;
  }

  public List<Interaction> getAllInteractions() {
    return interactionRepository.findAll();
  }

  public List<Interaction> searchByStatus(InteractionStatus status) {
    return interactionRepository.findByStatus(status);
  }
  
  public List<Interaction> searchByType(InteractionType type) {
    return interactionRepository.findByInteractionType(type);
  }
  
  public Interaction updateInteraction(Long id, Interaction updatedInteraction) {
    Interaction existing = interactionRepository.findById(id)
        .orElseThrow(() -> new IllegalArgumentException("Interaction not found with id " + id));
  
    existing.setInteractionType(updatedInteraction.getInteractionType());
    existing.setInteractionDate(updatedInteraction.getInteractionDate());
    existing.setDescription(updatedInteraction.getDescription());
    existing.setStatus(updatedInteraction.getStatus());
  
    return interactionRepository.save(existing);
  }
  
  public void deleteInteraction(Long id) {
    Interaction interaction = interactionRepository.findById(id)
        .orElseThrow(() -> new IllegalArgumentException("Interaction not found with id " + id));
    interactionRepository.delete(interaction);
  }
}

