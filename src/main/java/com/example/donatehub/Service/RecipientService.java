package com.example.donatehub.Service;

import com.example.donatehub.Entity.Recipient;
import com.example.donatehub.Exception.ResourceNotFoundException;
import com.example.donatehub.Repository.RecipientRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class RecipientService {

    private final RecipientRepository recipientRepository;

    public RecipientService(RecipientRepository recipientRepository) {
        this.recipientRepository = recipientRepository;
    }

    // CREATE
    public Recipient createRecipient(Recipient recipient) {
        return recipientRepository.save(recipient);
    }

    // READ ALL
    public List<Recipient> getAllRecipients() {
        return recipientRepository.findAll();
    }

    // READ BY ID
    public Recipient getRecipientById(Long id) {
        return recipientRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Recipient not found with id: " + id));
    }

    // UPDATE
    public Recipient updateRecipient(Long id, Recipient updatedRecipient) {

        Recipient existingRecipient = getRecipientById(id);

        existingRecipient.setName(updatedRecipient.getName());
        existingRecipient.setAddress(updatedRecipient.getAddress());

        return recipientRepository.save(existingRecipient);
    }

    // DELETE
    public void deleteRecipient(Long id) {

        Recipient existingRecipient = getRecipientById(id);

        recipientRepository.delete(existingRecipient);
    }
}