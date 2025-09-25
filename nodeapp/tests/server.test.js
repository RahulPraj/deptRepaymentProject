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

  // 1. GET all loans returns mocked loans
  test('GET /api/loans returns loans', async () => {
    Loan.find.mockResolvedValue([mockLoan]);
    const res = await request(app).get('/api/loans');
    expect(res.status).toBe(200);
    expect(res.body[0].loanName).toBe('Car Loan');
  });

  // 2. POST adds a loan successfully
  test('POST /api/loans adds a loan', async () => {
    Loan.mockImplementation((data) => ({
      ...data,
      _id: '12345',
      save: jest.fn().mockResolvedValue(true)
    }));
    const res = await request(app)
      .post('/api/loans')
      .send({ loanName: 'Car Loan', principal: 10000, interestRate: 5.5, termMonths: 36 });
    expect(res.status).toBe(200);
    expect(res.body.loanName).toBe('Car Loan');
  });

  // 3. GET repayment plan sorted by snowball
  test('GET /api/loans/repayment?method=snowball', async () => {
    const loanA = { loanName: 'Loan A', principal: 3000, interestRate: 4, termMonths: 12 };
    const loanB = { loanName: 'Loan B', principal: 1000, interestRate: 6, termMonths: 12 };
    Loan.find.mockResolvedValue([loanA, loanB]);
    const res = await request(app).get('/api/loans/repayment').query({ method: 'snowball' });
    expect(res.body[0].loanName).toBe('Loan B'); // smallest principal first
  });

  // 4. GET repayment plan sorted by avalanche
  test('GET /api/loans/repayment?method=avalanche', async () => {
    const loanX = { loanName: 'Loan X', principal: 1000, interestRate: 9, termMonths: 12 };
    const loanY = { loanName: 'Loan Y', principal: 2000, interestRate: 12, termMonths: 12 };
    Loan.find.mockResolvedValue([loanX, loanY]);
    const res = await request(app).get('/api/loans/repayment').query({ method: 'avalanche' });
    expect(res.body[0].interestRate).toBe(12); // highest interest first
  });

  // 5. DELETE removes loan successfully
  test('DELETE /api/loans/:id deletes loan', async () => {
    Loan.findByIdAndDelete.mockResolvedValue(mockLoan);
    const res = await request(app).delete(`/api/loans/${mockLoan._id}`);
    expect(res.status).toBe(200);
    expect(res.body.message).toBe('Loan deleted');
  });

  // 6. GET all loans returns empty array when none exist
  test('GET /api/loans returns empty array', async () => {
    Loan.find.mockResolvedValue([]);
    const res = await request(app).get('/api/loans');
    expect(res.body).toEqual([]);
  });

  // 7. POST with missing field returns error
  test('POST /api/loans missing field', async () => {
    Loan.mockImplementation((data) => ({
      ...data,
      save: jest.fn().mockRejectedValue(new Error('Validation error'))
    }));
    const res = await request(app)
      .post('/api/loans')
      .send({ principal: 10000, interestRate: 5.5, termMonths: 36 }); // missing loanName
    expect(res.status).toBe(400);
    expect(res.body.error).toBe('Validation error');
  });

  // 8. GET repayment with unknown method returns unsorted
  test('GET /api/loans/repayment unknown method', async () => {
    Loan.find.mockResolvedValue([mockLoan]);
    const res = await request(app).get('/api/loans/repayment').query({ method: 'random' });
    expect(res.status).toBe(200);
    expect(res.body[0].loanName).toBe('Car Loan');
  });

  // 9. DELETE non-existing loan returns success (mocked)
  test('DELETE /api/loans/:id for non-existing loan', async () => {
    Loan.findByIdAndDelete.mockResolvedValue(null);
    const res = await request(app).delete(`/api/loans/999`);
    expect(res.status).toBe(200);
    expect(res.body.message).toBe('Loan deleted');
  });

  // 10. GET /api/loans returns correct headers
  test('GET /api/loans returns JSON content type', async () => {
    Loan.find.mockResolvedValue([mockLoan]);
    const res = await request(app)
      .get('/api/loans')
      .set('Accept', 'application/json');
    expect(res.headers['content-type']).toMatch(/json/);
    expect(res.status).toBe(200);
  });
});
