package com.myfinbank.customer.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import com.myfinbank.customer.dto.WithdrawDTO;
import com.myfinbank.customer.dto.DepositDTO;
import com.myfinbank.customer.dto.AccountDTO;
import com.myfinbank.customer.service.AccountService;

@RestController
@RequestMapping("/accounts")
public class AccountController {

    @Autowired
    private AccountService accountService;

    @PostMapping("/create")
    public ResponseEntity<AccountDTO> createAccount(
            @RequestBody AccountDTO accountDTO) {

        AccountDTO response =
                accountService.createAccount(accountDTO);

        return ResponseEntity.ok(response);
    }
    @PostMapping("/deposit")
    public ResponseEntity<AccountDTO> depositAmount(
            @RequestBody DepositDTO depositDTO) {

        AccountDTO response =
                accountService.depositAmount(depositDTO);

        return ResponseEntity.ok(response);
    }
    @PostMapping("/withdraw")
    public ResponseEntity<AccountDTO> withdrawAmount(
            @RequestBody WithdrawDTO withdrawDTO) {

        AccountDTO response =
                accountService.withdrawAmount(withdrawDTO);

        return ResponseEntity.ok(response);
    }
}