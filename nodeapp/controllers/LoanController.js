const Loan = require('../models/Loan');

// Add new loan
exports.addLoan = async (req, res) => {
  try {
    const loan = new Loan(req.body);
    await loan.save();
    res.json(loan);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Get all loans
exports.getAllLoans = async (req, res) => {
  try {
    const loans = await Loan.find();
    res.json(loans);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get repayment plan
exports.getRepaymentPlan = async (req, res) => {
  try {
    const { method } = req.query;
    let loans = await Loan.find();

    if (method === 'snowball') {
      loans = loans.sort((a, b) => a.principal - b.principal);
    } else if (method === 'avalanche') {
      loans = loans.sort((a, b) => b.interestRate - a.interestRate);
    }

    res.json(loans);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Delete loan
exports.deleteLoan = async (req, res) => {
  try {
    await Loan.findByIdAndDelete(req.params.id);
    res.json({ message: 'Loan deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
