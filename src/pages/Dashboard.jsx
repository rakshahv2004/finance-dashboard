import { useState, useEffect } from "react";
import Charts from "../components/Charts";
import Insights from "../components/Insights";
import Transactions from "../components/Transactions";
import Loader from "../components/Loader";
import { DollarSign, TrendingUp, TrendingDown } from "lucide-react";
import { motion } from "framer-motion";

function Dashboard() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => setLoading(false), 1000);
  }, []);

  if (loading) return <Loader />;

  const transactions = [
    { amount: 3000, type: "income" },
    { amount: 2000, type: "expense" },
    { amount: 3000, type: "income" },
    { amount: 2000, type: "expense" },
  ];

  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((acc, curr) => acc + curr.amount, 0);

  const expenses = transactions
    .filter((t) => t.type === "expense")
    .reduce((acc, curr) => acc + curr.amount, 0);

  const balance = income - expenses;

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 py-6 px-4">

      {/* ✅ CENTERED CONTAINER (IMPORTANT FIX) */}
      <div className="max-w-5xl mx-auto space-y-8">

        {/* ✅ CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-gradient-to-r from-green-400 to-green-500 text-white p-6 rounded-2xl shadow-lg flex gap-4"
          >
            <DollarSign />
            <div>
              <p>Total Balance</p>
              <h2 className="text-2xl font-bold">₹{balance}</h2>
            </div>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-gradient-to-r from-blue-400 to-blue-500 text-white p-6 rounded-2xl shadow-lg flex gap-4"
          >
            <TrendingUp />
            <div>
              <p>Income</p>
              <h2 className="text-2xl font-bold">₹{income}</h2>
            </div>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-gradient-to-r from-red-400 to-red-500 text-white p-6 rounded-2xl shadow-lg flex gap-4"
          >
            <TrendingDown />
            <div>
              <p>Expenses</p>
              <h2 className="text-2xl font-bold">₹{expenses}</h2>
            </div>
          </motion.div>

        </div>

        {/* ✅ CHARTS */}
        <Charts />

        {/* ✅ INSIGHTS */}
        <Insights />

        {/* ✅ TRANSACTIONS */}
        <Transactions />

      </div>
    </div>
  );
}

export default Dashboard;