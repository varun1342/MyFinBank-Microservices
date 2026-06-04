package com.myfinbank.customer.service.impl;

import java.util.Optional;

import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.myfinbank.customer.dto.CustomerRequestDTO;
import com.myfinbank.customer.dto.CustomerResponseDTO;
import com.myfinbank.customer.dto.LoginRequestDTO;
import com.myfinbank.customer.entity.Customer;
import com.myfinbank.customer.repository.CustomerRepository;
import com.myfinbank.customer.service.CustomerService;

@Service
public class CustomerServiceImpl implements CustomerService {

    @Autowired
    private CustomerRepository customerRepository;
    @Override
    public CustomerResponseDTO registerCustomer(CustomerRequestDTO requestDTO) {

        System.out.println("EMAIL = " + requestDTO.getEmail());
        System.out.println("FIRSTNAME = " + requestDTO.getFirstName());

        Customer customer = new Customer();

        customer.setFirstName(requestDTO.getFirstName());
        customer.setLastName(requestDTO.getLastName());
        customer.setEmail(requestDTO.getEmail());
        customer.setMobileNumber(requestDTO.getMobileNumber());
        customer.setPassword(requestDTO.getPassword());
        customer.setAddress(requestDTO.getAddress());
        customer.setStatus("ACTIVE");

        Customer savedCustomer = customerRepository.save(customer);

        CustomerResponseDTO responseDTO = new CustomerResponseDTO();

        BeanUtils.copyProperties(savedCustomer, responseDTO);

        return responseDTO;
    }
    @Override
    public String loginCustomer(LoginRequestDTO loginRequestDTO) {

        Optional<Customer> customerOpt =
                customerRepository.findByEmail(loginRequestDTO.getEmail());

        if (customerOpt.isPresent()) {

            Customer customer = customerOpt.get();

            if (customer.getPassword()
                    .equals(loginRequestDTO.getPassword())) {

                return "Login Successful";
            }
        } 

        return "Invalid Email or Password";
    }
}