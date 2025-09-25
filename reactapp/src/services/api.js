import axios from 'axios';

const BASE_URL = 'https://8080-ecefccaacaee334887655bdfddbacaacfbctwo.premiumproject.examly.io/api/loans';

export const addLoan = (loan) => axios.post(BASE_URL, loan);
export const getLoans = () => axios.get(BASE_URL);
export const getRepaymentPlan = (method) => axios.get(`${BASE_URL}/repayment?method=${method}`);
