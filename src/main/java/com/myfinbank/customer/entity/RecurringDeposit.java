package com.myfinbank.customer.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.ToString;

@Entity
@Table(name = "recurring_deposit")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class RecurringDeposit {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long rdId;

    @Column(unique = true, nullable = false)
    private String rdNumber;

    @Column(nullable = false)
    private Double monthlyAmount;

    private Double interestRate;

    private Integer tenureMonths;

    private String status;

    @ManyToOne
    @JoinColumn(name = "customer_id")
    @ToString.Exclude
    private Customer customer;
}