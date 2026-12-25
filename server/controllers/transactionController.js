
import Transaction from '../models/Transaction.js';
import Category from '../models/Category.js';
import mongoose from 'mongoose';

// Create Transaction
export const createTransaction = async (req, res) => {
  try {
    const { title, amount, type, category, date, description } = req.body;

    // Validate required fields
    if (!title || amount === undefined || !type || !category) {
      return res.status(400).json({
        success: false,
        message: 'Please provide title, amount, type and category'
      });
    }

    // Validate amount
    if (!Number.isFinite(Number(amount)) || Number(amount) <= 0) {
      return res.status(400).json({
        success: false,
        message: 'Amount must be greater than zero'
      });
    }

    // Validate transaction type
    if (!['income', 'expense'].includes(type)) {
      return res.status(400).json({
        success: false,
        message: 'Type must be income or expense'
      });
    }

    // Validate category ID
    if (!mongoose.Types.ObjectId.isValid(category)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid category ID'
      });
    }

    // Verify category belongs to user and matches transaction type
    const selectedCategory = await Category.findOne({
      _id: category,
      user: req.user.userId,
      type
    });

    if (!selectedCategory) {
      return res.status(400).json({
        success: false,
        message: 'Invalid category for this transaction type'
      });
    }

    const transaction = await Transaction.create({
      user: req.user.userId,
      title: title.trim(),
      amount: Number(amount),
      type,
      category: selectedCategory._id,
      date: date || Date.now(),
      description
    });

    return res.status(201).json({
      success: true,
      message: 'Transaction created successfully',
      transaction
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Failed to create transaction',
      error: error.message
    });
  }
};

// Get All Transactions
export const getTransactions = async (req, res) => {
  try {
    const { type, category, startDate, endDate } = req.query;

    const filter = {
      user: req.user.userId
    };

    if (type) {
      if (!['income', 'expense'].includes(type)) {
        return res.status(400).json({
          success: false,
          message: 'Invalid transaction type'
        });
      }

      filter.type = type;
    }

    if (category) {
      if (!mongoose.Types.ObjectId.isValid(category)) {
        return res.status(400).json({
          success: false,
          message: 'Invalid category ID'
        });
      }

      filter.category = category;
    }

    if (startDate || endDate) {
      const dateFilter = {};

      if (startDate) {
        const start = new Date(startDate);

        if (Number.isNaN(start.getTime())) {
          return res.status(400).json({
            success: false,
            message: 'Invalid start date'
          });
        }

        start.setHours(0, 0, 0, 0);
        dateFilter.$gte = start;
      }

      if (endDate) {
        const end = new Date(endDate);

        if (Number.isNaN(end.getTime())) {
          return res.status(400).json({
            success: false,
            message: 'Invalid end date'
          });
        }

        end.setHours(23, 59, 59, 999);
        dateFilter.$lte = end;
      }

      filter.date = dateFilter;
    }

    const transactions = await Transaction.find(filter)
      .populate('category', 'name type color icon')
      .sort({ date: -1 });

    return res.status(200).json({
      success: true,
      count: transactions.length,
      transactions
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Failed to fetch transactions',
      error: error.message
    });
  }
};

// Delete Transaction
export const deleteTransaction = async (req, res) => {
  try {
    const transaction = await Transaction.findOneAndDelete({
      _id: req.params.id,
      user: req.user.userId
    });

    if (!transaction) {
      return res.status(404).json({
        success: false,
        message: 'Transaction not found'
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Transaction deleted successfully'
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Failed to delete transaction',
      error: error.message
    });
  }
};

// Update Transaction
export const updateTransaction = async (req, res) => {
  try {
    const { title, amount, type, category, date, description } = req.body;

    const transaction = await Transaction.findOne({
      _id: req.params.id,
      user: req.user.userId
    });

    if (!transaction) {
      return res.status(404).json({
        success: false,
        message: 'Transaction not found'
      });
    }

    const newType = type ?? transaction.type;
    const newCategory = category ?? transaction.category;

    if (!['income', 'expense'].includes(newType)) {
      return res.status(400).json({
        success: false,
        message: 'Type must be income or expense'
      });
    }

    if (amount !== undefined &&
        (!Number.isFinite(Number(amount)) || Number(amount) <= 0)) {
      return res.status(400).json({
        success: false,
        message: 'Amount must be greater than zero'
      });
    }

    if (category !== undefined &&
        !mongoose.Types.ObjectId.isValid(category)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid category ID'
      });
    }

    const selectedCategory = await Category.findOne({
      _id: newCategory,
      user: req.user.userId,
      type: newType
    });

    if (!selectedCategory) {
      return res.status(400).json({
        success: false,
        message: 'Invalid category for this transaction type'
      });
    }

    if (title !== undefined) {
      if (!title.trim()) {
        return res.status(400).json({
          success: false,
          message: 'Title cannot be empty'
        });
      }

      transaction.title = title.trim();
    }

    if (amount !== undefined) {
      transaction.amount = Number(amount);
    }

    transaction.type = newType;
    transaction.category = selectedCategory._id;

    if (date !== undefined) {
      const updatedDate = new Date(date);

      if (Number.isNaN(updatedDate.getTime())) {
        return res.status(400).json({
          success: false,
          message: 'Invalid transaction date'
        });
      }

      transaction.date = updatedDate;
    }

    if (description !== undefined) {
      transaction.description = description;
    }

    await transaction.save();

    return res.status(200).json({
      success: true,
      message: 'Transaction updated successfully',
      transaction
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Failed to update transaction',
      error: error.message
    });
  }
};

// Dashboard Summary
export const getDashboardSummary = async (req, res) => {
  try {
    const userId = new mongoose.Types.ObjectId(req.user.userId);

    const summary = await Transaction.aggregate([
      {
        $match: {
          user: userId
        }
      },
      {
        $group: {
          _id: '$type',
          total: { $sum: '$amount' },
          count: { $sum: 1 }
        }
      }
    ]);

    const totalIncome =
      summary.find(item => item._id === 'income')?.total || 0;

    const totalExpenses =
      summary.find(item => item._id === 'expense')?.total || 0;

    const totalTransactions = summary.reduce(
      (sum, item) => sum + item.count,
      0
    );

    return res.status(200).json({
      success: true,
      totalIncome,
      totalExpenses,
      balance: totalIncome - totalExpenses,
      totalTransactions
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Failed to fetch dashboard summary',
      error: error.message
    });
  }
};
