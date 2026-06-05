package com.myfinbank.admin.service;

import java.util.List;

import com.myfinbank.admin.dto.LoginDTO;
import com.myfinbank.admin.model.Admin;
import com.myfinbank.admin.model.Customer;
import com.myfinbank.admin.model.Loan;

public interface AdminService {

    List<Customer> getAllCustomers();

    List<Loan> getAllLoans();

    String approveLoan(Long loanId);

    String rejectLoan(Long loanId);

    String activateCustomer(Long customerId);

    String deactivateCustomer(Long customerId);
    
    String registerAdmin(Admin admin);

    String loginAdmin(LoginDTO loginDTO);

    String logoutAdmin();
}