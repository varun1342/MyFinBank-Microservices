package com.myfinbank.customer.service;

import com.myfinbank.customer.dto.CustomerRequestDTO;
import com.myfinbank.customer.dto.CustomerResponseDTO;
import com.myfinbank.customer.dto.LoginRequestDTO;

public interface CustomerService {

    CustomerResponseDTO registerCustomer(CustomerRequestDTO requestDTO);

    String loginCustomer(LoginRequestDTO loginRequestDTO);
}