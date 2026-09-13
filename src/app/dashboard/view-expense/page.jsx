"use client";

import React, { useEffect, useState } from "react";

import { getExpenses } from "@/services/ExpenseService";
import { toast } from "react-toastify";

import {
  MdInfo,
  MdTimer,
  MdSearch,
} from "react-icons/md";

import ExpenseView from "@/components/user/ExpenseView";

import {
  Button,
  TextInput,
  Datepicker,
  Label,
} from "flowbite-react";

function ViewExpenses() {
  const [expenses, setExpenses] = useState([]);
  const [allExpenses, setAllExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");

  const [searchKeyword, setSearchKeyword] = useState("");

  const [filters, setFilters] = useState({
    minPrice: "",
    maxPrice: "",
    fromDate: null,
    toDate: null,
  });

  // ==========================================
  // Load Expenses
  // ==========================================
  async function loadExpense(
    minPrice = "",
    maxPrice = ""
  ) {
    setLoading(true);
    setLoadError("");

    try {
      const data = await getExpenses(
        minPrice,
        maxPrice
      );

      console.log("Expenses:", data);

      setAllExpenses(data);
      setExpenses(data);
    } catch (error) {
      console.error(error);
      setLoadError("We could not load your expenses. Please try again.");

      toast.error(
        "Error in loading expenses"
      );
    } finally {
      setLoading(false);
    }
  }

  // ==========================================
  // Initial Load
  // ==========================================
  useEffect(() => {
    loadExpense();
  }, []);

  // ==========================================
  // Apply All Filters
  // ==========================================
  useEffect(() => {
    let result = [...allExpenses];

    // ------------------------------------------
    // Search Filter
    // ------------------------------------------
    const keyword = searchKeyword
      .trim()
      .toLowerCase();

    if (keyword) {
      result = result.filter((expense) =>
        expense.title
          ?.toLowerCase()
          .includes(keyword)
      );
    }

    // ------------------------------------------
    // Date Filter
    // ------------------------------------------
    if (filters.fromDate) {
      const from = new Date(
        filters.fromDate
      );

      from.setHours(0, 0, 0, 0);

      result = result.filter((expense) => {
        const expenseDate = new Date(
          expense.createdAt || expense.date
        );

        expenseDate.setHours(0, 0, 0, 0);

        return expenseDate >= from;
      });
    }

    if (filters.toDate) {
      const to = new Date(
        filters.toDate
      );

      to.setHours(23, 59, 59, 999);

      result = result.filter((expense) => {
        const expenseDate = new Date(
          expense.createdAt || expense.date
        );

        return expenseDate <= to;
      });
    }

    setExpenses(result);
  }, [
    allExpenses,
    searchKeyword,
    filters.fromDate,
    filters.toDate,
  ]);

  // ==========================================
  // Apply Price Filter
  // ==========================================
  const applyFilter = async () => {
    try {
      const data = await getExpenses(
        filters.minPrice,
        filters.maxPrice
      );

      setAllExpenses(data);
      setExpenses(data);
    } catch (error) {
      console.error(error);

      toast.error(
        "Error applying filter"
      );
    }
  };

  // ==========================================
  // Today Filter
  // ==========================================
  const filterToday = () => {
    const today = new Date();

    setFilters((prev) => ({
      ...prev,
      fromDate: today,
      toDate: today,
    }));
  };

  // ==========================================
  // Yesterday Filter
  // ==========================================
  const filterYesterday = () => {
    const yesterday = new Date();

    yesterday.setDate(
      yesterday.getDate() - 1
    );

    setFilters((prev) => ({
      ...prev,
      fromDate: yesterday,
      toDate: yesterday,
    }));
  };

  // ==========================================
  // Last 7 Days
  // ==========================================
  const filterLast7Days = () => {
    const today = new Date();

    const sevenDaysAgo = new Date();

    sevenDaysAgo.setDate(
      today.getDate() - 6
    );

    setFilters((prev) => ({
      ...prev,
      fromDate: sevenDaysAgo,
      toDate: today,
    }));
  };

  // ==========================================
  // This Month
  // ==========================================
  const filterThisMonth = () => {
    const today = new Date();

    const firstDay = new Date(
      today.getFullYear(),
      today.getMonth(),
      1
    );

    setFilters((prev) => ({
      ...prev,
      fromDate: firstDay,
      toDate: today,
    }));
  };

  // ==========================================
  // Clear Filters
  // ==========================================
  const clearFilter = async () => {
    setFilters({
      minPrice: "",
      maxPrice: "",
      fromDate: null,
      toDate: null,
    });

    setSearchKeyword("");

    await loadExpense();
  };

  // ==========================================
  // Remove Expense
  // ==========================================
  const removeExpense = (expenseId) => {
    setExpenses((prev) =>
      prev.filter(
        (expense) =>
          expense._id !== expenseId
      )
    );

    setAllExpenses((prev) =>
      prev.filter(
        (expense) =>
          expense._id !== expenseId
      )
    );
  };

  // ==========================================
  // Update Expense
  // ==========================================
  const handleExpenseUpdated = (updated) => {
    setExpenses((prev) =>
      prev.map((expense) =>
        expense._id === updated._id
          ? {
              ...expense,
              ...updated,
            }
          : expense
      )
    );

    setAllExpenses((prev) =>
      prev.map((expense) =>
        expense._id === updated._id
          ? {
              ...expense,
              ...updated,
            }
          : expense
      )
    );
  };

  return (
    <div className="mx-auto w-full max-w-7xl space-y-6">

      <section className="relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white px-5 py-6 shadow-sm sm:px-7">
        <div className="absolute inset-x-0 top-0 h-1 bg-linear-to-r from-indigo-600 via-sky-500 to-emerald-400" />
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-indigo-600">
              Expense records
            </p>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              View Expenses
            </h1>
            <p className="mt-1 text-sm leading-6 text-slate-500">
              Search, filter, and manage your spending history.
            </p>
          </div>
          <div className="rounded-xl bg-slate-50 px-4 py-3 ring-1 ring-inset ring-slate-200">
            <p className="text-xs font-medium text-slate-500">Showing</p>
            <p className="mt-0.5 text-xl font-bold text-slate-900">{expenses.length}</p>
          </div>
        </div>
      </section>

      {/* ======================================
          Search
      ====================================== */}
      <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm">
        <TextInput
          icon={MdSearch}
          sizing="md"
          color="gray"
          value={searchKeyword}
          onChange={(e) =>
            setSearchKeyword(
              e.target.value
            )
          }
          placeholder="Search expenses by title..."
          shadow
        />
      </div>

      {/* ======================================
          Filters Card
      ====================================== */}
      <div className="relative z-40 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">

        {/* Header */}
        <div className="flex items-center justify-between mb-3">

          <h3 className="text-sm font-semibold text-slate-800 dark:text-neutral-200">
            Filters
          </h3>

          <span className="text-xs text-gray-500">
            {expenses.length} results
          </span>

        </div>

        {/* ==================================
            Filter Inputs
        ================================== */}
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4 items-end">

          {/* Min Price */}
          <div className="flex flex-col">

            <Label
              htmlFor="minPrice"
              className="text-gray-600 px-1 text-xs"
            >
              Min price
            </Label>

            <TextInput
              id="minPrice"
              type="number"
              sizing="sm"
              placeholder="0"
              value={filters.minPrice}
              onChange={(e) =>
                setFilters((prev) => ({
                  ...prev,
                  minPrice:
                    e.target.value,
                }))
              }
            />

          </div>

          {/* Max Price */}
          <div className="flex flex-col">

            <Label
              htmlFor="maxPrice"
              className="text-gray-600 px-1 text-xs"
            >
              Max price
            </Label>

            <TextInput
              id="maxPrice"
              type="number"
              sizing="sm"
              placeholder="10000"
              value={filters.maxPrice}
              onChange={(e) =>
                setFilters((prev) => ({
                  ...prev,
                  maxPrice:
                    e.target.value,
                }))
              }
            />

          </div>

          {/* From Date */}
          <div className="flex flex-col">

            <Label
              htmlFor="fromDate"
              className="text-gray-600 px-1 text-xs"
            >
              From date
            </Label>

            <Datepicker
              id="fromDate"
              sizing="sm"
              placeholder="From date"
              onChange={(date) =>
                setFilters((prev) => ({
                  ...prev,
                  fromDate: date,
                }))
              }
            />

          </div>

          {/* To Date */}
          <div className="flex flex-col">

            <Label
              htmlFor="toDate"
              className="text-gray-600 px-1 text-xs"
            >
              To date
            </Label>

            <Datepicker
              id="toDate"
              sizing="sm"
              placeholder="To date"
              onChange={(date) =>
                setFilters((prev) => ({
                  ...prev,
                  toDate: date,
                }))
              }
            />

          </div>

          {/* ==================================
              Quick Filters
          ================================== */}
          <div className="flex flex-wrap gap-2 sm:col-span-2 xl:col-span-4">

            <Button
              type="button"
              onClick={filterToday}
              className="cursor-pointer flex justify-center gap-1 items-center"
              color="gray"
              size="xs"
            >
              <MdTimer />
              <span>Today</span>
            </Button>

            <Button
              type="button"
              onClick={filterYesterday}
              className="cursor-pointer flex justify-center gap-1 items-center"
              color="gray"
              size="xs"
            >
              <MdTimer />
              <span>Yesterday</span>
            </Button>

            <Button
              type="button"
              onClick={filterLast7Days}
              className="cursor-pointer flex justify-center gap-1 items-center"
              color="gray"
              size="xs"
            >
              <MdTimer />
              <span>Last 7 days</span>
            </Button>

            <Button
              type="button"
              onClick={filterThisMonth}
              className="cursor-pointer flex justify-center gap-1 items-center"
              color="gray"
              size="xs"
            >
              <MdTimer />
              <span>This month</span>
            </Button>

          </div>
        </div>

        {/* ==================================
            Action Buttons
        ================================== */}
        <div className="mt-5 flex flex-wrap gap-2 border-t border-slate-100 pt-4">

          <Button
            type="button"
            onClick={applyFilter}
            className="cursor-pointer"
            size="sm"
            color="green"
          >
            Apply filter
          </Button>

          <Button
            type="button"
            onClick={clearFilter}
            className="cursor-pointer"
            size="sm"
            color="red"
            outline
          >
            Clear
          </Button>

        </div>
      </div>

      {/* ======================================
          Expenses
      ====================================== */}
      {loading ? (

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3" aria-label="Loading expenses">
          {[1, 2, 3].map((item) => (
            <div key={item} className="h-44 animate-pulse rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="h-4 w-2/5 rounded bg-slate-200" />
              <div className="mt-5 h-3 w-4/5 rounded bg-slate-100" />
              <div className="mt-3 h-3 w-3/5 rounded bg-slate-100" />
              <div className="mt-8 h-3 w-1/3 rounded bg-slate-100" />
            </div>
          ))}
        </div>

      ) : loadError ? (

        <div className="rounded-2xl border border-red-200 bg-red-50 px-6 py-10 text-center">
          <MdInfo className="mx-auto text-red-500" size={38} />
          <h2 className="mt-3 text-lg font-semibold text-red-900">Unable to load expenses</h2>
          <p className="mt-1 text-sm text-red-700">{loadError}</p>
          <Button type="button" onClick={() => loadExpense()} className="mt-5" color="failure" size="sm">
            Try again
          </Button>
        </div>

      ) : expenses.length > 0 ? (

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">

          {expenses.map((expense) => (
            <ExpenseView
              key={expense._id}
              expense={expense}
              removeExpense={removeExpense}
              onUpdateExpense={
                handleExpenseUpdated
              }
            />
          ))}

        </div>

      ) : (

        /* ====================================
           Empty State
        ==================================== */
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center shadow-sm">

          <MdInfo
            className="mx-auto text-indigo-400"
            size={38}
          />

          <h1 className="mt-3 text-xl font-semibold text-slate-900">
            No expenses found
          </h1>

          <p className="mx-auto mt-1 max-w-md text-sm leading-6 text-slate-500">
            Try changing your search or filters, or add your first expense to start tracking your spending.
          </p>

        </div>
      )}

    </div>
  );
}

export default ViewExpenses;

