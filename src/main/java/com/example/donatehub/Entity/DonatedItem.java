package com.example.donatehub.Entity;

import com.example.donatehub.Enum.ItemCategory;
import com.example.donatehub.Enum.ItemCondition;
import jakarta.persistence.*;
import jakarta.validation.constraints.NotNull;

@Entity
@Table(name = "donated_item")
public class DonatedItem {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Enumerated(EnumType.STRING)
    @NotNull(message = "Category is required")
    private ItemCategory category;

    @Enumerated(EnumType.STRING)
    @NotNull(message = "Condition is required")
    @Column(name = "item_condition")
    private ItemCondition condition;

    @ManyToOne
    @JoinColumn(name = "drive_id", nullable = false)
    private DonationDrive drive;

    @ManyToOne
    @JoinColumn(name = "donor_id", nullable = false)
    private Donor donor;

    public DonatedItem() {
    }

    public DonatedItem(ItemCategory category, ItemCondition condition,
                       DonationDrive drive, Donor donor) {
        this.category = category;
        this.condition = condition;
        this.drive = drive;
        this.donor = donor;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public ItemCategory getCategory() {
        return category;
    }

    public void setCategory(ItemCategory category) {
        this.category = category;
    }

    public ItemCondition getCondition() {
        return condition;
    }

    public void setCondition(ItemCondition condition) {
        this.condition = condition;
    }

    public DonationDrive getDrive() {
        return drive;
    }

    public void setDrive(DonationDrive drive) {
        this.drive = drive;
    }

    public Donor getDonor() {
        return donor;
    }

    public void setDonor(Donor donor) {
        this.donor = donor;
    }
}