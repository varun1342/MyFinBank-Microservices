package com.myfinbank.customer.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.myfinbank.customer.entity.RecurringDeposit;

@Repository
public interface RecurringDepositRepository
        extends JpaRepository<RecurringDeposit, Long> {

}