package com.example.donatehub.Repository;

import com.example.donatehub.Entity.Distribution;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface DistributionRepository extends JpaRepository<Distribution, Long> {

    boolean existsByItemId(Long itemId);

    List<Distribution> findByItemDriveId(Long driveId);

    long countByItemDriveId(Long driveId);
}