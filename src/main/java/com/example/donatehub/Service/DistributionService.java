package com.example.donatehub.Service;

import com.example.donatehub.Entity.Distribution;
import com.example.donatehub.Entity.DonatedItem;
import com.example.donatehub.Entity.Recipient;
import com.example.donatehub.Exception.ResourceNotFoundException;
import com.example.donatehub.Repository.DistributionRepository;
import com.example.donatehub.Repository.DonatedItemRepository;
import com.example.donatehub.Repository.RecipientRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
public class DistributionService {

    private final DistributionRepository distributionRepository;
    private final DonatedItemRepository donatedItemRepository;
    private final RecipientRepository recipientRepository;

    public DistributionService(
            DistributionRepository distributionRepository,
            DonatedItemRepository donatedItemRepository,
            RecipientRepository recipientRepository) {

        this.distributionRepository = distributionRepository;
        this.donatedItemRepository = donatedItemRepository;
        this.recipientRepository = recipientRepository;
    }

    // CREATE DISTRIBUTION
    public Distribution createDistribution(Long itemId, Long recipientId) {

        DonatedItem item = donatedItemRepository.findById(itemId)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Donated item not found with id: " + itemId));

        Recipient recipient = recipientRepository.findById(recipientId)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Recipient not found with id: " + recipientId));

        // An item can be distributed only once
        if (distributionRepository.existsByItemId(itemId)) {
            throw new IllegalArgumentException(
                    "Item has already been distributed");
        }

        Distribution distribution = new Distribution();

        distribution.setDistributedDate(LocalDate.now());
        distribution.setItem(item);
        distribution.setRecipient(recipient);

        return distributionRepository.save(distribution);
    }

    // GET ALL DISTRIBUTIONS
    public List<Distribution> getAllDistributions() {

        return distributionRepository.findAll();
    }

    // GET DISTRIBUTION BY ID
    public Distribution getDistributionById(Long id) {

        return distributionRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Distribution not found with id: " + id));
    }

    // DELETE DISTRIBUTION
    public void deleteDistribution(Long id) {

        Distribution distribution = getDistributionById(id);

        distributionRepository.delete(distribution);
    }

    // UPDATE DISTRIBUTION
    public Distribution updateDistribution(
            Long id,
            Long itemId,
            Long recipientId) {

        Distribution existingDistribution =
                getDistributionById(id);

        DonatedItem item = donatedItemRepository.findById(itemId)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Donated item not found with id: " + itemId));

        Recipient recipient = recipientRepository.findById(recipientId)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Recipient not found with id: " + recipientId));

        // Check whether the new item is already distributed
        if (!existingDistribution.getItem().getId().equals(itemId)
                && distributionRepository.existsByItemId(itemId)) {

            throw new IllegalArgumentException(
                    "Item has already been distributed");
        }

        existingDistribution.setItem(item);
        existingDistribution.setRecipient(recipient);

        return distributionRepository.save(existingDistribution);
    }

    // GET DISTRIBUTIONS BY DRIVE
    public List<Distribution> getDistributionsByDrive(Long driveId) {

        return distributionRepository.findByItemDriveId(driveId);
    }

    // COUNT DISTRIBUTED ITEMS IN A DRIVE
    public long getDistributedCount(Long driveId) {

        return distributionRepository.countByItemDriveId(driveId);
    }

    // CHECK WHETHER AN ITEM IS ALREADY DISTRIBUTED
    public boolean isItemDistributed(Long itemId) {

        return distributionRepository.existsByItemId(itemId);
    }
}