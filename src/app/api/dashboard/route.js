import { NextResponse } from "next/server";
import mongoose from "mongoose";
import { connectDB } from "@/lib/mongodb";
import Expense from "@/models/Expense";
import { authMiddleware } from "@/middleware/auth";

function monthKey(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
}

function monthLabel(key) {
  const date = new Date(`${key}-01T00:00:00`);
  return date.toLocaleDateString("en-IN", { month: "short", year: "numeric" });
}

async function getDashboardHandler(req) {
  try {
    const userId = req.userId;

    if (!userId || !mongoose.Types.ObjectId.isValid(userId)) {
      return NextResponse.json({ message: "Invalid user identity" }, { status: 403 });
    }

    await connectDB();

    const owner = new mongoose.Types.ObjectId(userId);
    const filter = {
      userId: owner,
      hidden: false,
      isDeleted: false,
    };

    const [summary, monthly, categories, recent] = await Promise.all([
      Expense.aggregate([
        { $match: filter },
        {
          $group: {
            _id: null,
            totalExpenses: { $sum: "$rs" },
            transactionCount: { $sum: 1 },
          },
        },
      ]),
      Expense.aggregate([
        { $match: filter },
        {
          $group: {
            _id: {
              year: { $year: "$createdAt" },
              month: { $month: "$createdAt" },
            },
            expenses: { $sum: "$rs" },
          },
        },
        { $sort: { "_id.year": 1, "_id.month": 1 } },
      ]),
      Expense.aggregate([
        { $match: filter },
        {
          $group: {
            _id: { $ifNull: ["$category", "Other"] },
            amount: { $sum: "$rs" },
          },
        },
        { $sort: { amount: -1 } },
      ]),
      Expense.find(filter)
        .sort({ createdAt: -1 })
        .limit(8)
        .select("title description rs createdAt paymentMethod category")
        .lean(),
    ]);

    const totalExpenses = summary[0]?.totalExpenses || 0;
    const transactionCount = summary[0]?.transactionCount || 0;
    const now = new Date();
    const monthMap = new Map(
      monthly.map((item) => [
        `${item._id.year}-${String(item._id.month).padStart(2, "0")}`,
        item.expenses,
      ])
    );
    const months = Array.from({ length: 12 }, (_, index) => {
      const date = new Date(now.getFullYear(), now.getMonth() - 11 + index, 1);
      const key = monthKey(date);
      return {
        key,
        label: monthLabel(key),
        income: 0,
        expenses: monthMap.get(key) || 0,
      };
    });

    const trend = Array.from({ length: 7 }, (_, index) => {
      const date = new Date(now);
      date.setDate(now.getDate() - 6 + index);
      const start = new Date(date);
      start.setHours(0, 0, 0, 0);
      const end = new Date(date);
      end.setHours(23, 59, 59, 999);
      return { date, start, end };
    });
    const trendRows = await Expense.aggregate([
      {
        $match: {
          ...filter,
          createdAt: { $gte: trend[0].start, $lte: trend[trend.length - 1].end },
        },
      },
      {
        $group: {
          _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } },
          amount: { $sum: "$rs" },
        },
      },
    ]);
    const trendMap = new Map(trendRows.map((row) => [row._id, row.amount]));

    return NextResponse.json({
      currency: "INR",
      totalIncome: 0,
      totalExpenses,
      balance: -totalExpenses,
      transactionCount,
      monthly,
      categories: categories.map((item) => ({
        category: item._id || "Other",
        amount: item.amount,
      })),
      trend: trend.map(({ date }) => {
        const key = date.toISOString().slice(0, 10);
        return { date: key, amount: trendMap.get(key) || 0 };
      }),
      recentTransactions: recent.map((item) => ({
        id: item._id.toString(),
        title: item.title,
        description: item.description,
        amount: item.rs,
        date: item.createdAt,
        paymentmethod: item.paymentMethod,
        category: item.category || "Other",
      })),
    });
  } catch (error) {
    console.error("Dashboard data error:", error);
    return NextResponse.json(
      { message: "Unable to load dashboard data" },
      { status: 500 }
    );
  }
}

export const GET = authMiddleware(getDashboardHandler);
