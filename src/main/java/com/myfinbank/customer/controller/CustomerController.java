package com.myfinbank.customer.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.myfinbank.customer.dto.CustomerRequestDTO;
import com.myfinbank.customer.dto.CustomerResponseDTO;
import com.myfinbank.customer.dto.LoginRequestDTO;
import com.myfinbank.customer.service.CustomerService;

@RestController
@RequestMapping("/customers")
public class CustomerController {

    @Autowired
    private CustomerService customerService;

    @PostMapping("/register")
    public ResponseEntity<String> registerCustomer(
            @RequestBody CustomerRequestDTO requestDTO) {

        customerService.registerCustomer(requestDTO);

        return ResponseEntity.ok("Customer Registered Successfully");
    }

    @PostMapping("/login")
    public ResponseEntity<String> loginCustomer(
            @RequestBody LoginRequestDTO loginRequestDTO) {

        String response =
                customerService.loginCustomer(loginRequestDTO);

        return ResponseEntity.ok(response);
    }
}