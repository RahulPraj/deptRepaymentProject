const express = require('express');
const router = express.Router();
const loanController = require('../controllers/loanController');

router.post('/', loanController.addLoan);
router.get('/', loanController.getAllLoans);
router.get('/repayment', loanController.getRepaymentPlan);
router.delete('/:id', loanController.deleteLoan);

module.exports = router;
