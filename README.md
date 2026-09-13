# Expense-Tracker
# 💰 Expense Tracker

A simple and efficient web-based Expense Tracker application built with Next.js. 
This application helps users manage their daily expenses, track spending, analyze 
financial activities, and maintain their personal expense records in an organized way.

---

## 📌 About The Project

Expense Tracker is a full-stack web application developed to make personal expense 
management easier and more efficient.

Users can create an account, log in securely, add their daily expenses, view their 
expense history, search and filter transactions, and analyze their spending through 
an interactive dashboard.

The application also provides different payment methods and useful visual 
representations of expense data to help users understand their spending habits.

---

## ✨ Features

- 🔐 User Registration and Login
- 🔑 Secure Authentication
- 💸 Add New Expenses
- 📝 Manage Expense Details
- 📊 Interactive Dashboard
- 📈 Expense Analytics
- 🔎 Search Expenses
- 🗓️ Filter Expenses by Date
- 💳 Multiple Payment Methods
- 🧾 View Recent Transactions
- 🗑️ Delete Expenses
- ♻️ Recycle Bin
- 🔄 Restore Deleted Expenses
- 📱 Responsive User Interface
- 🤖 AI-Based Expense Insights

---

## 🛠️ Technologies Used

### Frontend

- Next.js
- React.js
- JavaScript
- Tailwind CSS
- Flowbite React
- Framer Motion
- React Icons
- Lucide React

### Backend

- Next.js API Routes
- Node.js
- MongoDB
- Mongoose

### Authentication & Security

- JWT
- bcrypt
- Local Storage
- Middleware

### Data Visualization

- Chart.js

---

## 📂 Project Structure

```text
expense-tracker/
│
├── .next/                       # Next.js generated files
├── node_modules/                # Project dependencies
│
├── src/
│   │
│   ├── app/                     # Next.js App Router
│   │   ├── api/                 # Backend API routes
│   │   ├── dashboard/           # Dashboard pages
│   │   ├── login/               # Login page
│   │   ├── register/            # Registration page
│   │   ├── layout.jsx           # Root layout
│   │   └── page.jsx             # Home page
│   │
│   ├── components/              # Reusable UI components
│   │
│   ├── context/                 # React Context
│   │
│   ├── lib/                     # Database and library utilities
│   │
│   ├── middleware/              # Middleware and route protection
│   │
│   ├── models/                  # Mongoose database models
│   │
│   ├── services/                # API and business logic services
│   │
│   └── utils/                   # Helper and utility functions
│
├── .env                         # Environment variables
├── .gitignore                   # Git ignored files
├── eslint.config.mjs            # ESLint configuration
├── jsconfig.json                # JavaScript configuration
├── next.config.mjs              # Next.js configuration
├── package.json                 # Project dependencies
├── package-lock.json             # Dependency lock file
├── postcss.config.mjs           # PostCSS configuration
└── README.md                    # Project documentation
