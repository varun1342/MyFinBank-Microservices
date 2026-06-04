package com.myfinbank.customer.service;

import com.myfinbank.customer.dto.AccountDTO;
import com.myfinbank.customer.dto.DepositDTO;
import com.myfinbank.customer.dto.WithdrawDTO;

public interface AccountService {

    AccountDTO createAccount(AccountDTO accountDTO);

    AccountDTO depositAmount(DepositDTO depositDTO);
    
    AccountDTO withdrawAmount(WithdrawDTO withdrawDTO);
}