package com.myfinbank.customer.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.myfinbank.customer.entity.FixedDeposit;

@Repository
public interface FixedDepositRepository
        extends JpaRepository<FixedDeposit, Long> {

}