package com.example.donatehub.Controller;

import com.example.donatehub.Entity.DonatedItem;
import com.example.donatehub.Service.DonatedItemService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/items")
public class DonatedItemController {

    private final DonatedItemService donatedItemService;

    public DonatedItemController(DonatedItemService donatedItemService) {
        this.donatedItemService = donatedItemService;
    }

    // CREATE
    @PostMapping
    public ResponseEntity<DonatedItem> createItem(
            @Valid @RequestBody DonatedItem item,
            @RequestParam Long driveId,
            @RequestParam Long donorId) {

        return new ResponseEntity<>(
                donatedItemService.createItem(item, driveId, donorId),
                HttpStatus.CREATED
        );
    }

    // READ ALL
    @GetMapping
    public ResponseEntity<List<DonatedItem>> getAllItems() {

        return ResponseEntity.ok(
                donatedItemService.getAllItems()
        );
    }

    // READ BY ID
    @GetMapping("/{id}")
    public ResponseEntity<DonatedItem> getItemById(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                donatedItemService.getItemById(id)
        );
    }

    // GET ITEMS BY DRIVE
    @GetMapping("/drive/{driveId}")
    public ResponseEntity<List<DonatedItem>> getItemsByDrive(
            @PathVariable Long driveId) {

        return ResponseEntity.ok(
                donatedItemService.getItemsByDrive(driveId)
        );
    }

    // UPDATE
    @PutMapping("/{id}")
    public ResponseEntity<DonatedItem> updateItem(
            @PathVariable Long id,
            @Valid @RequestBody DonatedItem item,
            @RequestParam Long driveId,
            @RequestParam Long donorId) {

        return ResponseEntity.ok(
                donatedItemService.updateItem(
                        id,
                        item,
                        driveId,
                        donorId
                )
        );
    }

    // DELETE
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteItem(
            @PathVariable Long id) {

        donatedItemService.deleteItem(id);

        return ResponseEntity.noContent().build();
    }
}