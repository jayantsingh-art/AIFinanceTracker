import { create } from 'zustand';

const CATEGORIES = {
  expense: [
    'Food & Drinks', 'Transportation', 'Shopping', 'Entertainment',
    'Bills & Utilities', 'Healthcare', 'Education', 'Travel',
    'Groceries', 'Rent', 'Insurance', 'Other Expense'
  ],
  income: ['Salary', 'Freelance', 'Investment', 'Gift', 'Other Income'],
  savingsGoal: [
    'Emergency Fund', 'Vacation', 'Electronics', 'Education',
    'Home', 'Vehicle', 'Other'
  ]
};

export const useCategoryStore = create(() => ({
  categories: CATEGORIES,

  getCategories: (type) => {
    if (type === 'all') {
      return [...CATEGORIES.expense, ...CATEGORIES.income];
    }

    return CATEGORIES[type] || [];
  },

  isValidCategory: (type, category) => {
    if (type === 'all') {
      return [...CATEGORIES.expense, ...CATEGORIES.income].includes(category);
    }

    return CATEGORIES[type]?.includes(category) || false;
  }
}));
