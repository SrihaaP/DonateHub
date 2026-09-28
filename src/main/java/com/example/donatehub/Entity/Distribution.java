package com.example.donatehub.Entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotNull;

import java.time.LocalDate;

@Entity
@Table(
        name = "distribution",
        uniqueConstraints = {
                @UniqueConstraint(columnNames = "item_id")
        }
)
public class Distribution {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotNull(message = "Distribution date is required")
    private LocalDate distributedDate;

    @OneToOne
    @JoinColumn(name = "item_id", nullable = false, unique = true)
    private DonatedItem item;

    @ManyToOne
    @JoinColumn(name = "recipient_id", nullable = false)
    private Recipient recipient;

    public Distribution() {
    }

    public Distribution(LocalDate distributedDate,
                        DonatedItem item,
                        Recipient recipient) {
        this.distributedDate = distributedDate;
        this.item = item;
        this.recipient = recipient;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public LocalDate getDistributedDate() {
        return distributedDate;
    }

    public void setDistributedDate(LocalDate distributedDate) {
        this.distributedDate = distributedDate;
    }

    public DonatedItem getItem() {
        return item;
    }

    public void setItem(DonatedItem item) {
        this.item = item;
    }

    public Recipient getRecipient() {
        return recipient;
    }

    public void setRecipient(Recipient recipient) {
        this.recipient = recipient;
    }
}