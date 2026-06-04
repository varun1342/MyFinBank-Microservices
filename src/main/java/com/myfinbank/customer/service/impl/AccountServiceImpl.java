package com.myfinbank.customer.service.impl;

import org.springframework.beans.BeanUtils;
import java.util.Optional;
import com.myfinbank.customer.dto.WithdrawDTO;

import com.myfinbank.customer.dto.DepositDTO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.myfinbank.customer.dto.AccountDTO;
import com.myfinbank.customer.entity.Account;
import com.myfinbank.customer.repository.AccountRepository;
import com.myfinbank.customer.service.AccountService;

@Service
public class AccountServiceImpl implements AccountService {

    @Autowired
    private AccountRepository accountRepository;

    @Override
    public AccountDTO createAccount(AccountDTO accountDTO) {

        Account account = new Account();

        account.setAccountNumber(accountDTO.getAccountNumber());
        account.setBalance(accountDTO.getBalance());
        account.setAccountType(accountDTO.getAccountType());

        Account savedAccount = accountRepository.save(account);

        AccountDTO responseDTO = new AccountDTO();

        responseDTO.setAccountNumber(savedAccount.getAccountNumber());
        responseDTO.setBalance(savedAccount.getBalance());
        responseDTO.setAccountType(savedAccount.getAccountType());

        return responseDTO;
    }
    @Override
    public AccountDTO depositAmount(DepositDTO depositDTO) {

        Optional<Account> accountOpt =
                accountRepository.findByAccountNumber(
                        depositDTO.getAccountNumber());

        if (accountOpt.isPresent()) {

            Account account = accountOpt.get();

            account.setBalance(
                    account.getBalance() + depositDTO.getAmount());

            Account savedAccount =
                    accountRepository.save(account);

            AccountDTO responseDTO = new AccountDTO();

            responseDTO.setAccountNumber(
                    savedAccount.getAccountNumber());

            responseDTO.setBalance(
                    savedAccount.getBalance());

            responseDTO.setAccountType(
                    savedAccount.getAccountType());

            return responseDTO;
        }

        return null;
    }
    @Override
    public AccountDTO withdrawAmount(WithdrawDTO withdrawDTO) {

        Optional<Account> accountOpt =
                accountRepository.findByAccountNumber(
                        withdrawDTO.getAccountNumber());

        if (accountOpt.isPresent()) {

            Account account = accountOpt.get();

            if (account.getBalance() < withdrawDTO.getAmount()) {
                return null;
            }

            account.setBalance(
                    account.getBalance() - withdrawDTO.getAmount());

            Account savedAccount =
                    accountRepository.save(account);

            AccountDTO responseDTO = new AccountDTO();

            responseDTO.setAccountNumber(
                    savedAccount.getAccountNumber());

            responseDTO.setBalance(
                    savedAccount.getBalance());

            responseDTO.setAccountType(
                    savedAccount.getAccountType());

            return responseDTO;
        }

        return null;
    }
}