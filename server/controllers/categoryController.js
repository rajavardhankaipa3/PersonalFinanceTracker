import Category from '../models/Category.js';

// Create a category
export const createCategory = async (req, res) => {
  try {
    const { name, type, color, icon } = req.body;

    if (!name || !type) {
      return res.status(400).json({
        success: false,
        message: 'Category name and type are required'
      });
    }

    if (!['income', 'expense'].includes(type)) {
      return res.status(400).json({
        success: false,
        message: 'Type must be income or expense'
      });
    }

    const category = await Category.create({
      user: req.user.userId,
      name: name.trim(),
      type,
      color,
      icon
    });

    return res.status(201).json({
      success: true,
      message: 'Category created successfully',
      category
    });

  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: 'Category already exists'
      });
    }

    return res.status(500).json({
      success: false,
      message: 'Failed to create category',
      error: error.message
    });
  }
};

// Get all categories for logged-in user
export const getCategories = async (req, res) => {
  try {
    const categories = await Category.find({
      user: req.user.userId
    }).sort({ type: 1, name: 1 });

    return res.status(200).json({
      success: true,
      count: categories.length,
      categories
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Failed to fetch categories',
      error: error.message
    });
  }
};