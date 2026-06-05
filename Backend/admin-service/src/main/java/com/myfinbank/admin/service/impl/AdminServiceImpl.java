package com.myfinbank.admin.service.impl;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.myfinbank.admin.dto.LoginDTO;
import com.myfinbank.admin.feign.CustomerFeignClient;
import com.myfinbank.admin.model.Admin;
import com.myfinbank.admin.model.Customer;
import com.myfinbank.admin.model.Loan;
import com.myfinbank.admin.repository.AdminRepository;
import com.myfinbank.admin.security.JwtUtil;
import com.myfinbank.admin.service.AdminService;

@Service
public class AdminServiceImpl implements AdminService {

    @Autowired
    private CustomerFeignClient customerFeignClient;

    @Autowired
    private AdminRepository adminRepository;

    @Autowired
    private JwtUtil jwtUtil;

    @Override
    public List<Customer> getAllCustomers() {
        return customerFeignClient.getAllCustomers();
    }

    @Override
    public List<Loan> getAllLoans() {
        return customerFeignClient.getAllLoans();
    }

    @Override
    public String approveLoan(Long loanId) {
        return customerFeignClient.approveLoan(loanId);
    }

    @Override
    public String rejectLoan(Long loanId) {
        return customerFeignClient.rejectLoan(loanId);
    }

    @Override
    public String activateCustomer(Long customerId) {
        return customerFeignClient.activateCustomer(customerId);
    }

    @Override
    public String deactivateCustomer(Long customerId) {
        return customerFeignClient.deactivateCustomer(customerId);
    }

    @Override
    public String registerAdmin(Admin admin) {

        adminRepository.save(admin);

        return "Admin Registered Successfully";
    }

    @Override
    public String loginAdmin(LoginDTO loginDTO) {

        Admin admin = adminRepository
                .findByEmail(loginDTO.getEmail())
                .orElse(null);

        if (admin == null) {
            return "Admin Not Found";
        }

        if (!admin.getPassword()
                .equals(loginDTO.getPassword())) {

            return "Invalid Password";
        }

        return jwtUtil.generateToken(
                admin.getEmail());
    }

    @Override
    public String logoutAdmin() {

        return "Admin Logged Out Successfully";
    }
}