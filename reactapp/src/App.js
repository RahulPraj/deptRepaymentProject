import React, { useState, useEffect } from 'react';
import LoanForm from './components/LoanForm';
import RepaymentPlan from './components/RepaymentPlan';
import { getRepaymentPlan } from './services/api';

function App() {
  const [loans, setLoans] = useState([]);
  const [method, setMethod] = useState('snowball');

  const fetchPlan = async () => {
    const res = await getRepaymentPlan(method);
    setLoans(res.data);
  };

  useEffect(() => {
    fetchPlan();
  }, [method]);

  return (
    <div>
      <h1>Debt Repayment Planner</h1>
      <LoanForm onAdd={fetchPlan} />
      <select value={method} onChange={(e) => setMethod(e.target.value)}>
        <option value="snowball">Snowball</option>
        <option value="avalanche">Avalanche</option>
      </select>
      <RepaymentPlan loans={loans} />
    </div>
  );
}

export default App;
