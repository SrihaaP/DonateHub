package com.example.donatehub.Service;

import com.example.donatehub.Entity.DonationDrive;
import com.example.donatehub.Exception.ResourceNotFoundException;
import com.example.donatehub.Repository.DonationDriveRepository;
import com.example.donatehub.Repository.DonatedItemRepository;
import com.example.donatehub.Repository.DistributionRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class DonationDriveService {

    private final DonationDriveRepository donationDriveRepository;
    private final DonatedItemRepository donatedItemRepository;
    private final DistributionRepository distributionRepository;

    public DonationDriveService(
            DonationDriveRepository donationDriveRepository,
            DonatedItemRepository donatedItemRepository,
            DistributionRepository distributionRepository) {

        this.donationDriveRepository = donationDriveRepository;
        this.donatedItemRepository = donatedItemRepository;
        this.distributionRepository = distributionRepository;
    }

    // CREATE
    public DonationDrive createDrive(DonationDrive drive) {

        validateDates(drive);

        return donationDriveRepository.save(drive);
    }

    // GET ALL
    public List<DonationDrive> getAllDrives() {

        return donationDriveRepository.findAll();
    }

    // GET BY ID
    public DonationDrive getDriveById(Long id) {

        return donationDriveRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Donation drive not found with id: " + id));
    }

    // UPDATE
    public DonationDrive updateDrive(
            Long id,
            DonationDrive updatedDrive) {

        DonationDrive existingDrive = getDriveById(id);

        validateDates(updatedDrive);

        existingDrive.setName(updatedDrive.getName());
        existingDrive.setStartDate(updatedDrive.getStartDate());
        existingDrive.setEndDate(updatedDrive.getEndDate());

        return donationDriveRepository.save(existingDrive);
    }

    // DELETE
    public void deleteDrive(Long id) {

        DonationDrive existingDrive = getDriveById(id);

        donationDriveRepository.delete(existingDrive);
    }

    // VALIDATE DATES
    private void validateDates(DonationDrive drive) {

        if (drive.getStartDate() != null
                && drive.getEndDate() != null
                && drive.getEndDate()
                .isBefore(drive.getStartDate())) {

            throw new IllegalArgumentException(
                    "End date cannot be before start date");
        }
    }

    // TOTAL ITEMS COLLECTED
    public long getTotalCollected(Long driveId) {

        getDriveById(driveId);

        return donatedItemRepository.countByDriveId(driveId);
    }

    // TOTAL ITEMS DISTRIBUTED
    public long getTotalDistributed(Long driveId) {

        getDriveById(driveId);

        return distributionRepository.countByItemDriveId(driveId);
    }

    // REMAINING ITEMS
    public long getRemainingItems(Long driveId) {

        long collected = getTotalCollected(driveId);

        long distributed = getTotalDistributed(driveId);

        return collected - distributed;
    }

    // CHECK WHETHER ITEM IS DISTRIBUTED
    public boolean isItemDistributed(Long itemId) {

        return distributionRepository.existsByItemId(itemId);
    }
}