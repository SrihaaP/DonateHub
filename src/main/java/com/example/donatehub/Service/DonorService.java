package com.example.donatehub.Service;

import com.example.donatehub.Entity.Donor;
import com.example.donatehub.Exception.ResourceNotFoundException;
import com.example.donatehub.Repository.DonorRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class DonorService {

    private final DonorRepository donorRepository;

    public DonorService(DonorRepository donorRepository) {
        this.donorRepository = donorRepository;
    }

    // CREATE
    public Donor createDonor(Donor donor) {
        return donorRepository.save(donor);
    }

    // READ ALL
    public List<Donor> getAllDonors() {
        return donorRepository.findAll();
    }

    // READ BY ID
    public Donor getDonorById(Long id) {
        return donorRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Donor not found with id: " + id));
    }

    // UPDATE
    public Donor updateDonor(Long id, Donor updatedDonor) {

        Donor existingDonor = getDonorById(id);

        existingDonor.setName(updatedDonor.getName());

        return donorRepository.save(existingDonor);
    }

    // DELETE
    public void deleteDonor(Long id) {

        Donor existingDonor = getDonorById(id);

        donorRepository.delete(existingDonor);
    }
}