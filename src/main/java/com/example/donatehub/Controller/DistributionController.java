package com.example.donatehub.Controller;

import com.example.donatehub.Entity.Distribution;
import com.example.donatehub.Service.DistributionService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/distributions")
public class DistributionController {

    private final DistributionService distributionService;

    public DistributionController(DistributionService distributionService) {
        this.distributionService = distributionService;
    }

    // CREATE
    @PostMapping
    public ResponseEntity<Distribution> createDistribution(
            @RequestParam Long itemId,
            @RequestParam Long recipientId) {

        return new ResponseEntity<>(
                distributionService.createDistribution(itemId, recipientId),
                HttpStatus.CREATED
        );
    }

    // READ ALL
    @GetMapping
    public ResponseEntity<List<Distribution>> getAllDistributions() {

        return ResponseEntity.ok(
                distributionService.getAllDistributions()
        );
    }

    // READ BY ID
    @GetMapping("/{id}")
    public ResponseEntity<Distribution> getDistributionById(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                distributionService.getDistributionById(id)
        );
    }

    // GET DISTRIBUTIONS BY DRIVE
    @GetMapping("/drive/{driveId}")
    public ResponseEntity<List<Distribution>> getDistributionsByDrive(
            @PathVariable Long driveId) {

        return ResponseEntity.ok(
                distributionService.getDistributionsByDrive(driveId)
        );
    }

    // UPDATE
    @PutMapping("/{id}")
    public ResponseEntity<Distribution> updateDistribution(
            @PathVariable Long id,
            @RequestParam Long itemId,
            @RequestParam Long recipientId) {

        return ResponseEntity.ok(
                distributionService.updateDistribution(
                        id,
                        itemId,
                        recipientId
                )
        );
    }

    // DELETE
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteDistribution(
            @PathVariable Long id) {

        distributionService.deleteDistribution(id);

        return ResponseEntity.noContent().build();
    }
}