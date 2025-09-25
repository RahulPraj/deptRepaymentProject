// Loan.js (Mongoose model version of Loan.java)

const mongoose = require('mongoose');

const loanSchema = new mongoose.Schema({
  loanName: { type: String, required: true },
  principal: { type: Number, required: true },
  interestRate: { type: Number, required: true },
  termMonths: { type: Number, required: true }
}, {
  timestamps: true // optional: similar to createdAt/updatedAt
});

module.exports = mongoose.model('Loan', loanSchema);
