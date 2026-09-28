package com.example.donatehub.Controller;

import com.example.donatehub.Entity.DonationDrive;
import com.example.donatehub.Entity.DonatedItem;
import com.example.donatehub.Service.DonationDriveService;
import com.example.donatehub.Service.DonatedItemService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/drives")
public class DonationDriveController {

    private final DonationDriveService donationDriveService;
    private final DonatedItemService donatedItemService;

    public DonationDriveController(
            DonationDriveService donationDriveService,
            DonatedItemService donatedItemService) {

        this.donationDriveService = donationDriveService;
        this.donatedItemService = donatedItemService;
    }

    // CREATE
    @PostMapping
    public ResponseEntity<DonationDrive> createDrive(
            @Valid @RequestBody DonationDrive drive) {

        return new ResponseEntity<>(
                donationDriveService.createDrive(drive),
                HttpStatus.CREATED
        );
    }

    // GET ALL
    @GetMapping
    public ResponseEntity<List<DonationDrive>> getAllDrives() {

        return ResponseEntity.ok(
                donationDriveService.getAllDrives()
        );
    }

    // GET BY ID
    @GetMapping("/{id}")
    public ResponseEntity<DonationDrive> getDriveById(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                donationDriveService.getDriveById(id)
        );
    }

    // UPDATE
    @PutMapping("/{id}")
    public ResponseEntity<DonationDrive> updateDrive(
            @PathVariable Long id,
            @Valid @RequestBody DonationDrive drive) {

        return ResponseEntity.ok(
                donationDriveService.updateDrive(id, drive)
        );
    }

    // DELETE
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteDrive(
            @PathVariable Long id) {

        donationDriveService.deleteDrive(id);

        return ResponseEntity.noContent().build();
    }

    // SUMMARY
    @GetMapping("/{id}/summary")
    public ResponseEntity<Map<String, Long>> getSummary(
            @PathVariable Long id) {

        long collected =
                donationDriveService.getTotalCollected(id);

        long distributed =
                donationDriveService.getTotalDistributed(id);

        long remaining =
                donationDriveService.getRemainingItems(id);

        Map<String, Long> summary = Map.of(
                "totalCollected", collected,
                "totalDistributed", distributed,
                "remainingItems", remaining
        );

        return ResponseEntity.ok(summary);
    }

    // UN DISTRIBUTED ITEMS
    @GetMapping("/{id}/undistributed")
    public ResponseEntity<List<DonatedItem>> getUndistributedItems(
            @PathVariable Long id) {

        List<DonatedItem> allItems =
                donatedItemService.getItemsByDrive(id);

        List<DonatedItem> undistributedItems =
                allItems.stream()
                        .filter(item ->
                                !donationDriveService
                                        .isItemDistributed(item.getId()))
                        .toList();

        return ResponseEntity.ok(undistributedItems);
    }
}