import { NextResponse } from 'next/server';
import Expense from '@/models/Expense';
import { connectDB } from '@/lib/mongodb';
import { authMiddleware } from '@/middleware/auth';

const singleExpenseHandler = async (request) => {
  try {
    await connectDB();
    const expenseId = request.url.split('/').pop();

    const expense = await Expense.findOne({
      _id: expenseId,
      userId: request.userId,
    });

    if (!expense) {
      return NextResponse.json({ message: 'Expense not found' }, { status: 404 });
    }

    return NextResponse.json(expense);
  } catch (error) {
    console.error('Error in singleExpense:', error);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
};

const updateExpenseHandler = async (request) => {
  try {
    await connectDB();
    const expenseId = request.url.split('/').pop();
    const { title, description, rs, hidden, paymentMethod, category } = await request.json();

    const updatedExpense = await Expense.findOneAndUpdate(
      { _id: expenseId, userId: request.userId },
      { title, description, rs, hidden, paymentMethod, category },
      { new: true }
    );

    if (!updatedExpense) {
      return NextResponse.json({ message: 'Expense not found' }, { status: 404 });
    }

    return NextResponse.json(updatedExpense);
  } catch (error) {
    console.error('Error in updateExpense:', error);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
};

const deleteExpenseHandler = async (request) => {
  try {
    await connectDB();
    const expenseId = request.url.split('/').pop();

    const expense = await Expense.findOne({
      _id: expenseId,
      userId: request.userId,
    });

    if (!expense) {
      return NextResponse.json({ message: 'Expense not found' }, { status: 404 });
    }

    if (expense.isDeleted) {
      return NextResponse.json({ message: 'Expense is already in recycle bin' }, { status: 409 });
    }

    expense.isDeleted = true;
    expense.deletedAt = new Date();
    await expense.save();

    return NextResponse.json({
      message: 'Expense moved to recycle bin',
      deletedId: expenseId,
      isDeleted: true,
      deletedAt: expense.deletedAt,
    });
  } catch (error) {
    console.error('Error in deleteExpense:', error);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
};

export const GET = authMiddleware(singleExpenseHandler);
export const PUT = authMiddleware(updateExpenseHandler);
export const DELETE = authMiddleware(deleteExpenseHandler);