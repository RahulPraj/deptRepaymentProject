const request = require('supertest');
const express = require('express');
const loanRoutes = require('../routers/loanRoutes');
const Loan = require('../models/Loan');

// Mock the Loan model
jest.mock('../models/Loan');

const app = express();
app.use(express.json());
app.use('/api/loans', loanRoutes);

describe('Loan API (mocked)', () => {
  const mockLoan = {
    _id: '12345',
    loanName: 'Car Loan',
    principal: 10000,
    interestRate: 5.5,
    termMonths: 36
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  // GET /api/loans
  test('GET /api/loans returns mocked loans', async () => {
    Loan.find.mockResolvedValue([mockLoan]);

    const res = await request(app).get('/api/loans');

    expect(res.status).toBe(200);
    expect(res.body[0].loanName).toBe('Car Loan');
  });

  // POST /api/loans
  test('POST /api/loans adds a loan', async () => {
    // Mock constructor to return object with save method
    Loan.mockImplementation((data) => {
      return {
        ...data,
        _id: '12345',
        save: jest.fn().mockResolvedValue(true)
      };
    });

    const res = await request(app)
      .post('/api/loans')
      .send({ loanName: 'Car Loan', principal: 10000, interestRate: 5.5, termMonths: 36 });

    expect(res.status).toBe(200);
    expect(res.body.loanName).toBe('Car Loan');
  });

  // GET /api/loans/repayment?method=snowball
  test('GET /api/loans/repayment?method=snowball', async () => {
    const loanA = { loanName: 'Loan A', principal: 3000, interestRate: 4, termMonths: 12 };
    const loanB = { loanName: 'Loan B', principal: 1000, interestRate: 6, termMonths: 12 };

    Loan.find.mockResolvedValue([loanA, loanB]);

    const res = await request(app).get('/api/loans/repayment').query({ method: 'snowball' });

    expect(res.status).toBe(200);
    expect(res.body[0].loanName).toBe('Loan B'); // smallest principal first
  });

  // GET /api/loans/repayment?method=avalanche
  test('GET /api/loans/repayment?method=avalanche', async () => {
    const loanX = { loanName: 'Loan X', principal: 1000, interestRate: 9, termMonths: 12 };
    const loanY = { loanName: 'Loan Y', principal: 2000, interestRate: 12, termMonths: 12 };

    Loan.find.mockResolvedValue([loanX, loanY]);

    const res = await request(app).get('/api/loans/repayment').query({ method: 'avalanche' });

    expect(res.status).toBe(200);
    expect(res.body[0].interestRate).toBe(12); // highest interest first
  });

  // DELETE /api/loans/:id
  test('DELETE /api/loans/:id deletes loan', async () => {
    Loan.findByIdAndDelete.mockResolvedValue(mockLoan);

    const res = await request(app).delete(`/api/loans/${mockLoan._id}`);

    expect(res.status).toBe(200);
    expect(res.body.message).toBe('Loan deleted');
    expect(Loan.findByIdAndDelete).toHaveBeenCalledWith(mockLoan._id);
  });
});
