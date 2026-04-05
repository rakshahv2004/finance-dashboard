# 💰 Finance Dashboard

## 📌 Overview

A modern, responsive **Finance Dashboard** built with React and Tailwind CSS.
It helps users track income, expenses, and overall financial health with interactive charts and real-time filtering.

---

## 🚀 Features

### 📊 Dashboard Summary

* Total Balance calculation
* Income and Expense breakdown
* Animated summary cards

### 📈 Data Visualization

* Line Chart for trends
* Pie Chart for category distribution

### 📄 Transactions Table

* View all transactions
* 🔍 Real-time search (no reload)
* 🎯 Filter by Income / Expense
* 💵 Right-aligned amount column (finance standard)

### 🔐 Role-Based UI (RBAC)

* **Admin**

  * Can see "+ Add Transaction" button
* **Viewer**

  * Read-only access

### 💡 Insights Section

* Smart financial summaries
* Clean and readable UI

### 🌙 Dark Mode

* Toggle between light and dark themes

### 💾 Persistence

* Data stored using **localStorage**

---

## 🛠 Tech Stack

* ⚛️ React (Vite)
* 🎨 Tailwind CSS
* 📊 Recharts
* 🔄 Context API (State Management)

---

## 📂 Project Structure

```
src/
 ├── components/
 │    ├── Navbar.jsx
 │    ├── Transactions.jsx
 │    ├── Charts.jsx
 │    ├── Insights.jsx
 │    ├── Loader.jsx
 │
 ├── context/
 │    └── AppContext.jsx
 │
 ├── data/
 │    └── transactions.js
 │
 ├── pages/
 │    └── Dashboard.jsx
```

---

## ⚙️ Setup Instructions

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

---

## 📱 Responsiveness

* Fully responsive layout
* Works on mobile, tablet, and desktop
* Uses Tailwind responsive utilities

---

## 🧠 Key Concepts Demonstrated

* React State Management (`useState`, Context API)
* Dynamic filtering & searching
* Role-Based Access Control (RBAC)
* Component-based architecture
* Clean UI/UX design principles

---

## ✅ Final Notes

* Clean console (no errors/logs)
* Optimized UI alignment
* Production-ready structure

---

## 👨‍💻 Author

Developed as part of a frontend assignment/project.


# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
