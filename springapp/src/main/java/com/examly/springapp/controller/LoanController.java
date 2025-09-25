package com.examly.springapp.controller;

import com.examly.springapp.model.Loan;
import com.examly.springapp.service.RepaymentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/loans")
@CrossOrigin(origins = "*") // Allow frontend to connect
public class LoanController {

    @Autowired
    private RepaymentService repaymentService;

    @PostMapping
    public Loan addLoan(@RequestBody Loan loan) {
        return repaymentService.saveLoan(loan);
    }

    @GetMapping
    public List<Loan> getAllLoans() {
        return repaymentService.getAllLoans();
    }
    @GetMapping("/repayment")
public List<Loan> getRepaymentPlan(@RequestParam String method) {
    return repaymentService.calculateRepaymentPlan(method);
}


    @DeleteMapping("/{id}")
    public void deleteLoan(@PathVariable Long id) {
        repaymentService.deleteLoan(id);
    }
}
