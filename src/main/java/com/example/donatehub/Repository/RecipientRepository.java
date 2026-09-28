package com.example.donatehub.Repository;

import com.example.donatehub.Entity.Recipient;
import org.springframework.data.jpa.repository.JpaRepository;

public interface RecipientRepository extends JpaRepository<Recipient, Long> {
}