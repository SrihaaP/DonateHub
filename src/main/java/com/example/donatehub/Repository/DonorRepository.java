package com.example.donatehub.Repository;

import com.example.donatehub.Entity.Donor;
import org.springframework.data.jpa.repository.JpaRepository;

public interface DonorRepository extends JpaRepository<Donor, Long> {
}