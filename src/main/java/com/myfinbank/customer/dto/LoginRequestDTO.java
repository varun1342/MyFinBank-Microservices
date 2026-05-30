package com.myfinbank.customer.dto;

import lombok.Data;

@Data
public class LoginRequestDTO {

    private String email;
    private String password;
    public String getPassword() {
        return password;
    }

    public String getEmail() {
        return email;
    }
}