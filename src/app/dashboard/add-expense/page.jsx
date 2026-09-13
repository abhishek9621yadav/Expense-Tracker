"use client";

import React, { useState } from "react";
import { toast } from "react-toastify";
import { createExpense } from "@/services/ExpenseService";

import {
Button,
Label,
TextInput,
Textarea,
Select,
ToggleSwitch,
} from "flowbite-react";

import {
MdOutlineCurrencyRupee,
MdTitle,
MdPayment,
} from "react-icons/md";

import { motion } from "framer-motion";

const AddExpense = () => {
const [formData, setFormData] = useState({
title: "",
description: "",
rs: 0,
paymentMethod: "Cash",
hidden: false,
});

const [creating, setCreating] = useState(false);

const previewAmount = new Intl.NumberFormat("en-IN", {
style: "currency",
currency: "INR",
maximumFractionDigits: 0,
}).format(Number(formData.rs || 0));

const handleChange = (e) => {
const { name, value, type, checked } = e.target;

setFormData((prev) => ({
  ...prev,
  [name]: type === "checkbox" ? checked : value,
}));


};

const handleSubmit = async (e) => {
e.preventDefault();

console.log("Expense Submitted:", formData);

try {
  setCreating(true);

  const payload = {
    ...formData,
    rs: Number(formData.rs),
  };

  const responseData = await createExpense(payload);

  console.log(responseData);

  toast.success("Expense created successfully...");

  setFormData({
    title: "",
    description: "",
    rs: 0,
    paymentMethod: "Cash",
    hidden: false,
  });
} catch (error) {
  console.log(error);

  toast.error("Error in creating expense");
} finally {
  setCreating(false);
}


};

return (
<motion.div
initial={{
y: 6,
opacity: 0,
}}
animate={{
y: 0,
opacity: 1,
}}
whileHover={{
y: -6,
scale: 1.01,
}}
className="relative mx-auto mt-2 max-w-3xl overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xl shadow-slate-200/60 dark:border-neutral-800 dark:bg-neutral-900"
>
{/* Accent and Glow */} <div className="relative"> <div className="absolute inset-x-0 top-0 h-1 bg-linear-to-r from-indigo-500 via-emerald-400 to-sky-500" />

    <div
      aria-hidden="true"
      className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-linear-to-br from-emerald-400/20 via-indigo-400/10 to-transparent blur-2xl"
    />
  </div>

  {/* Header */}
  <div className="border-b border-slate-100 px-5 pb-6 pt-7 dark:border-neutral-800 sm:px-8">
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

      <div>
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-indigo-600">
          New transaction
        </p>

        <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-neutral-100">
          Add New Expense
        </h2>

        <p className="mt-1 max-w-lg text-sm leading-6 text-slate-500 dark:text-neutral-400">
          Record a purchase and keep your spending history organized.
        </p>
      </div>

      {/* Amount Preview */}
      <div className="inline-flex w-fit items-center gap-2 rounded-xl bg-emerald-50 px-4 py-2.5 text-sm font-semibold text-emerald-700 ring-1 ring-inset ring-emerald-200 dark:bg-emerald-900/30 dark:text-emerald-300 dark:ring-emerald-800">
        <MdOutlineCurrencyRupee className="h-4 w-4" />
        <span>{previewAmount}</span>
      </div>

    </div>
  </div>

  {/* Form */}
  <form
    onSubmit={handleSubmit}
    className="px-5 py-6 sm:px-8 sm:py-8"
  >
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

      {/* Title */}
      <div className="md:col-span-1">
        <Label
          htmlFor="title"
          className="mb-2 block text-sm font-semibold text-slate-700 dark:text-neutral-200"
        >
          Title
        </Label>

        <TextInput
          id="title"
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder=" Enter expense title "
          icon={MdTitle}
          required
          shadow
        />
      </div>

      {/* Amount */}
      <div className="md:col-span-1">
        <Label
          htmlFor="rs"
          className="text-gray-700 dark:text-neutral-200"
        >
          Amount (₹)
        </Label>

        <TextInput
          id="rs"
          type="number"
          name="rs"
          value={formData.rs}
          onChange={handleChange}
          placeholder="0"
          icon={MdOutlineCurrencyRupee}
          min={0}
          step="1"
          shadow
          required
        />

        <p className="mt-2 text-xs text-slate-500 dark:text-neutral-400">
          You will spend:{" "}
          <span className="font-semibold">
            {previewAmount}
          </span>
        </p>
      </div>

      {/* Payment Method */}
      <div className="md:col-span-1">
        <Label
          htmlFor="paymentMethod"
          className="mb-2 block text-sm font-semibold text-slate-700 dark:text-neutral-200"
        >
          Payment Method
        </Label>

        <div className="relative">

          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
            <MdPayment className="h-5 w-5" />
          </div>

          <Select
            id="paymentMethod"
            name="paymentMethod"
            value={formData.paymentMethod}
            onChange={handleChange}
            className="pl-9"
            required
          >
            <option value="Cash">
              💵 Cash
            </option>

            <option value="Card">
              💳 Card
            </option>

            <option value="UPI">
              📱 UPI
            </option>

            <option value="Bank Transfer">
              🏦 Bank Transfer
            </option>
          </Select>

        </div>
      </div>

      {/* Hidden Toggle */}
      <div className="flex items-end md:col-span-1">
        <div className="w-full">

          <Label className="mb-2 block text-sm font-semibold text-slate-700 dark:text-neutral-200">
            Visibility
          </Label>

          <div className="mt-1 flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 dark:border-neutral-800">

            <span className="text-sm text-gray-600 dark:text-neutral-300">
              Mark as Hidden
            </span>

            <ToggleSwitch
              checked={formData.hidden}
              label=""
              onChange={(value) =>
                setFormData((prev) => ({
                  ...prev,
                  hidden: value,
                }))
              }
            />

          </div>
        </div>
      </div>

      {/* Description */}
      <div className="md:col-span-2">
        <Label
          htmlFor="description"
          className="mb-2 block text-sm font-semibold text-slate-700 dark:text-neutral-200"
        >
          Description
        </Label>

        <Textarea
          id="description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          rows={4}
          placeholder="Add a short note about this expense"
          required
          shadow
        />
      </div>

    </div>

    {/* Actions */}
    <div className="mt-8 flex flex-col-reverse gap-3 border-t border-slate-100 pt-6 sm:flex-row sm:items-center sm:justify-end dark:border-neutral-800">

      <Button
        type="submit"
        color="blue"
        className="w-full bg-indigo-600 shadow-lg shadow-indigo-200 transition hover:bg-indigo-700 sm:w-auto dark:shadow-none"
        disabled={creating}
      >
        {creating ? "Saving..." : "Save Expense"}
      </Button>

    </div>
  </form>
</motion.div>

);
};

export default AddExpense;
