package com.example.donatehub.Service;

import com.example.donatehub.Entity.DonationDrive;
import com.example.donatehub.Entity.DonatedItem;
import com.example.donatehub.Entity.Donor;
import com.example.donatehub.Exception.ResourceNotFoundException;
import com.example.donatehub.Repository.DonationDriveRepository;
import com.example.donatehub.Repository.DonatedItemRepository;
import com.example.donatehub.Repository.DonorRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class DonatedItemService {

    private final DonatedItemRepository donatedItemRepository;
    private final DonationDriveRepository donationDriveRepository;
    private final DonorRepository donorRepository;

    public DonatedItemService(
            DonatedItemRepository donatedItemRepository,
            DonationDriveRepository donationDriveRepository,
            DonorRepository donorRepository) {

        this.donatedItemRepository = donatedItemRepository;
        this.donationDriveRepository = donationDriveRepository;
        this.donorRepository = donorRepository;
    }

    // CREATE
    public DonatedItem createItem(
            DonatedItem item,
            Long driveId,
            Long donorId) {

        DonationDrive drive = donationDriveRepository.findById(driveId)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Donation drive not found with id: " + driveId));

        Donor donor = donorRepository.findById(donorId)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Donor not found with id: " + donorId));

        item.setDrive(drive);
        item.setDonor(donor);

        return donatedItemRepository.save(item);
    }

    // READ ALL
    public List<DonatedItem> getAllItems() {
        return donatedItemRepository.findAll();
    }

    // READ BY ID
    public DonatedItem getItemById(Long id) {
        return donatedItemRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Donated item not found with id: " + id));
    }

    // GET ITEMS BY DRIVE
    public List<DonatedItem> getItemsByDrive(Long driveId) {

        if (!donationDriveRepository.existsById(driveId)) {
            throw new ResourceNotFoundException(
                    "Donation drive not found with id: " + driveId);
        }

        return donatedItemRepository.findByDriveId(driveId);
    }

    // UPDATE
    public DonatedItem updateItem(
            Long id,
            DonatedItem updatedItem,
            Long driveId,
            Long donorId) {

        DonatedItem existingItem = getItemById(id);

        DonationDrive drive = donationDriveRepository.findById(driveId)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Donation drive not found with id: " + driveId));

        Donor donor = donorRepository.findById(donorId)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Donor not found with id: " + donorId));

        existingItem.setCategory(updatedItem.getCategory());
        existingItem.setCondition(updatedItem.getCondition());
        existingItem.setDrive(drive);
        existingItem.setDonor(donor);

        return donatedItemRepository.save(existingItem);
    }

    // DELETE
    public void deleteItem(Long id) {

        DonatedItem existingItem = getItemById(id);

        donatedItemRepository.delete(existingItem);
    }
}