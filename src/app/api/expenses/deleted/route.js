import { NextResponse } from 'next/server';
import Expense from '@/models/Expense';
import { connectDB } from '@/lib/mongodb';
import { authMiddleware } from '@/middleware/auth';

const getDeletedExpensesHandler = async (request) => {
  try {
    await connectDB();
    const userId = request.userId;

    const { searchParams } = new URL(request.url);
    const page = Math.max(parseInt(searchParams.get('page')) || 1, 1);
    const limit = Math.max(parseInt(searchParams.get('limit')) || 10, 1);
    const searchTerm = searchParams.get('q') || '';
    const category = searchParams.get('category') || '';
    const startDate = searchParams.get('startDate') || '';
    const endDate = searchParams.get('endDate') || '';
    const sortBy = ['deletedAt', 'createdAt', 'amount', 'category', 'description'].includes(searchParams.get('sortBy'))
      ? searchParams.get('sortBy')
      : 'deletedAt';
    const sortDir = searchParams.get('sortDir') === 'asc' ? 'asc' : 'desc';

    const query = {
      userId,
      isDeleted: true,
    };

    if (searchTerm) {
      const term = searchTerm.trim();
      const numericValue = Number(term);
      const searchQuery = [{ title: { $regex: term, $options: 'i' } }, { description: { $regex: term, $options: 'i' } }, { category: { $regex: term, $options: 'i' } }, { paymentMethod: { $regex: term, $options: 'i' } }];

      if (!Number.isNaN(numericValue)) {
        searchQuery.push({ rs: numericValue });
      }

      query.$or = searchQuery;
    }

    if (category && category !== 'all') {
      query.category = category;
    }

    if (startDate || endDate) {
      query.deletedAt = {};
      if (startDate) {
        query.deletedAt.$gte = new Date(`${startDate}T00:00:00.000Z`);
      }
      if (endDate) {
        query.deletedAt.$lte = new Date(`${endDate}T23:59:59.999Z`);
      }
    }

    const finalSort = { [sortBy]: sortDir === 'desc' ? -1 : 1 };
    const skip = (page - 1) * limit;

    const [expenses, total] = await Promise.all([
      Expense.find(query)
        .sort(finalSort)
        .skip(skip)
        .limit(limit)
        .select('title description rs category paymentMethod createdAt deletedAt userId isDeleted')
        .lean(),
      Expense.countDocuments(query),
    ]);

    const items = expenses.map((expense) => ({
      ...expense,
      id: expense._id.toString(),
      amount: expense.rs,
      category: expense.category || expense.paymentMethod || 'Other',
      date: expense.createdAt,
    }));

    const pages = Math.max(Math.ceil(total / limit), 1);

    return NextResponse.json({
      items,
      total,
      page,
      pages,
      pageSize: limit,
      hasNext: page < pages,
      hasPrev: page > 1,
    });
  } catch (error) {
    console.error('Error fetching deleted expenses:', error);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
};

export const GET = authMiddleware(getDeletedExpensesHandler);