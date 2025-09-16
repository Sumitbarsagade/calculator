// models/Expense.js
import mongoose from 'mongoose';

const expenseSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  type: { type: String, enum: ['saving', 'spent', 'lent'], required: true },
  amount: { type: Number, required: true },
  description: String,
  date: { type: Date, default: Date.now },
  returned: { type: Boolean, default: false }, // for 'lent'
});

module.exports = mongoose.model('Expense', expenseSchema);


export const User = mongoose.models.Expense || mongoose.model('Expense', expenseSchema);
