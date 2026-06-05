package com.myfinbank.admin.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.myfinbank.admin.dto.LoginDTO;
import com.myfinbank.admin.model.Admin;
import com.myfinbank.admin.model.Customer;
import com.myfinbank.admin.model.Loan;
import com.myfinbank.admin.service.AdminService;

@RestController
@RequestMapping("/admin")
public class AdminController {

    @Autowired
    private AdminService adminService;

    @GetMapping("/customers")
    public ResponseEntity<List<Customer>> getAllCustomers() {

        return ResponseEntity.ok(
                adminService.getAllCustomers());
    }

    @GetMapping("/loans")
    public ResponseEntity<List<Loan>> getAllLoans() {

        return ResponseEntity.ok(
                adminService.getAllLoans());
    }

    @PutMapping("/loan/approve/{loanId}")
    public ResponseEntity<String> approveLoan(
            @PathVariable Long loanId) {

        return ResponseEntity.ok(
                adminService.approveLoan(loanId));
    }

    @PutMapping("/loan/reject/{loanId}")
    public ResponseEntity<String> rejectLoan(
            @PathVariable Long loanId) {

        return ResponseEntity.ok(
                adminService.rejectLoan(loanId));
    }

    @PutMapping("/customer/activate/{customerId}")
    public ResponseEntity<String> activateCustomer(
            @PathVariable Long customerId) {

        return ResponseEntity.ok(
                adminService.activateCustomer(customerId));
    }

    @PutMapping("/customer/deactivate/{customerId}")
    public ResponseEntity<String> deactivateCustomer(
            @PathVariable Long customerId) {

        return ResponseEntity.ok(
                adminService.deactivateCustomer(customerId));
    }
    @PostMapping("/register")
    public ResponseEntity<?> registerAdmin(
            @RequestBody Admin admin) {

        return ResponseEntity.ok(
                adminService.registerAdmin(admin));
    }

    @PostMapping("/login")
    public ResponseEntity<?> loginAdmin(
            @RequestBody LoginDTO loginDTO) {

        return ResponseEntity.ok(
                adminService.loginAdmin(loginDTO));
    }

    @PostMapping("/logout")
    public ResponseEntity<String> logoutAdmin() {

        return ResponseEntity.ok(
                "Admin Logged Out Successfully");
    }
}