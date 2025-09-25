import React, { useState } from 'react';
import { addLoan } from '../services/api';
import './LoanForm.css'; // Import CSS here

function LoanForm({ onAdd }) {
  const [loan, setLoan] = useState({
    loanName: '',
    principal: '',
    interestRate: '',
    termMonths: ''
  });

  const handleChange = (e) => {
    setLoan({ ...loan, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await addLoan(loan);
    onAdd();
    setLoan({ loanName: '', principal: '', interestRate: '', termMonths: '' }); // Correct reset
  };

  return (
    <form className="loan-form" onSubmit={handleSubmit}>
      <input name="loanName" placeholder="Loan Name" onChange={handleChange} value={loan.loanName} />
      <input name="principal" placeholder="Principal" type="number" onChange={handleChange} value={loan.principal} />
      <input name="interestRate" placeholder="Interest Rate (%)" type="number" onChange={handleChange} value={loan.interestRate} />
      <input name="termMonths" placeholder="Term (Months)" type="number" onChange={handleChange} value={loan.termMonths} />
      <button type="submit">Add Loan</button>
    </form>
  );
}

export default LoanForm;
