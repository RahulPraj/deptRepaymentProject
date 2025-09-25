// loanController.js (Express version of LoanController)

const express = require('express');
const router = express.Router();
const repaymentService = require('../services/repaymentService'); // same as in Spring

// POST /api/loans
router.post('/', async (req, res) => {
  try {
    const loan = await repaymentService.saveLoan(req.body);
    res.json(loan);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// GET /api/loans
router.get('/', async (req, res) => {
  try {
    const loans = await repaymentService.getAllLoans();
    res.json(loans);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/loans/repayment?method=xyz
router.get('/repayment', async (req, res) => {
  try {
    const { method } = req.query;
    const result = await repaymentService.calculateRepaymentPlan(method);
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE /api/loans/:id
router.delete('/:id', async (req, res) => {
  try {
    await repaymentService.deleteLoan(req.params.id);
    res.json({ message: 'Loan deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
