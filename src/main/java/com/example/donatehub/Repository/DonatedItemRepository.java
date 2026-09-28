package com.example.donatehub.Repository;

import com.example.donatehub.Entity.DonatedItem;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface DonatedItemRepository extends JpaRepository<DonatedItem, Long> {

    List<DonatedItem> findByDriveId(Long driveId);

    long countByDriveId(Long driveId);
}