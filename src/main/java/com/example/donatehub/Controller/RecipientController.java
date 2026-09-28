package com.example.donatehub.Controller;

import com.example.donatehub.Entity.Recipient;
import com.example.donatehub.Service.RecipientService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/recipients")
public class RecipientController {

    private final RecipientService recipientService;

    public RecipientController(RecipientService recipientService) {
        this.recipientService = recipientService;
    }

    // CREATE
    @PostMapping
    public ResponseEntity<Recipient> createRecipient(
            @Valid @RequestBody Recipient recipient) {

        return new ResponseEntity<>(
                recipientService.createRecipient(recipient),
                HttpStatus.CREATED
        );
    }

    // READ ALL
    @GetMapping
    public ResponseEntity<List<Recipient>> getAllRecipients() {

        return ResponseEntity.ok(
                recipientService.getAllRecipients()
        );
    }

    // READ BY ID
    @GetMapping("/{id}")
    public ResponseEntity<Recipient> getRecipientById(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                recipientService.getRecipientById(id)
        );
    }

    // UPDATE
    @PutMapping("/{id}")
    public ResponseEntity<Recipient> updateRecipient(
            @PathVariable Long id,
            @Valid @RequestBody Recipient recipient) {

        return ResponseEntity.ok(
                recipientService.updateRecipient(id, recipient)
        );
    }

    // DELETE
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteRecipient(
            @PathVariable Long id) {

        recipientService.deleteRecipient(id);

        return ResponseEntity.noContent().build();
    }
}