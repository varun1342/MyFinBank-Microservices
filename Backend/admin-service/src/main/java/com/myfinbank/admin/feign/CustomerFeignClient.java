package com.myfinbank.admin.feign;

import java.util.List;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;

import com.myfinbank.admin.model.Customer;
import com.myfinbank.admin.model.Loan;

@FeignClient(name = "customer-service")
public interface CustomerFeignClient {

    @GetMapping("/customers/admin/customers")
    List<Customer> getAllCustomers();

    @GetMapping("/customers/admin/loans")
    List<Loan> getAllLoans();

    @PutMapping("/customers/admin/loan/approve/{loanId}")
    String approveLoan(@PathVariable Long loanId);

    @PutMapping("/customers/admin/loan/reject/{loanId}")
    String rejectLoan(@PathVariable Long loanId);

    @PutMapping("/customers/admin/customer/activate/{customerId}")
    String activateCustomer(@PathVariable Long customerId);

    @PutMapping("/customers/admin/customer/deactivate/{customerId}")
    String deactivateCustomer(@PathVariable Long customerId);
}