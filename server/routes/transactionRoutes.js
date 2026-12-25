import express from 'express';

import {
  createTransaction,
  getTransactions,
  deleteTransaction,
  updateTransaction,
  getDashboardSummary
} from '../controllers/transactionController.js';

import authMiddleware from '../middleware/authMiddleware.js';

const router = express.Router();

// Create transaction
router.post('/', authMiddleware, createTransaction);

// Get all transactions
router.get('/', authMiddleware, getTransactions);

// Delete transaction
router.delete('/:id', authMiddleware, deleteTransaction);

// Update transaction
router.put('/:id', authMiddleware, updateTransaction);

// Dashboard summary
router.get('/summary', authMiddleware, getDashboardSummary);

export default router;