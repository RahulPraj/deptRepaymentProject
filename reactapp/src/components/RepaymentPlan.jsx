import React from 'react';
import './RepaymentPlan.css'; // Import CSS

function RepaymentPlan({ loans }) {
  return (
    <div className="repayment-container">
      <h2>Repayment Plan</h2>
      <table className="repayment-table">
        <thead>
          <tr>
            <th>Lender</th>
            <th>Principal</th>
            <th>Interest Rate (%)</th>
            <th>Term (Months)</th>
          </tr>
        </thead>
        <tbody>
          {loans.map((loan, idx) => (
            <tr key={idx}>
              <td>{loan.loanName}</td>
              <td>₹{loan.principal.toLocaleString()}</td>
              <td>{loan.interestRate}%</td>
              <td>{loan.termMonths}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default RepaymentPlan;
