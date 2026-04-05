import data from "../data/transactions";
import { useState } from "react";
import { useAppContext } from "../context/AppContext";
import { Plus } from "lucide-react";

function Transactions() {
  const { role } = useAppContext();

  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  const filteredTransactions = data.filter((t) => {
    const matchesFilter =
      filter === "all" || t.type === filter;

    const matchesSearch = t.category
      .toLowerCase()
      .includes(search.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
          Transactions
        </h2>

        {role === "Admin" && (
          <button className="flex items-center gap-1 bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded-lg text-sm shadow">
            <Plus size={16} />
            Add Transaction
          </button>
        )}
      </div>

      {/* SEARCH + FILTER */}
      <div className="flex gap-3 mb-4">
        <input
          type="text"
          placeholder="Search category..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border px-3 py-2 rounded-md w-56 dark:bg-gray-700 dark:text-white"
        />

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="border px-3 py-2 rounded-md dark:bg-gray-700 dark:text-white"
        >
          <option value="all">All</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
      </div>

      {/* 🚨 WRAPPER FIX */}
      <div className="w-full overflow-hidden">

        {/* ✅ TABLE */}
        <table className="w-full table-fixed">

          {/* FORCE EXACT COLUMN WIDTH */}
          <colgroup>
            <col className="w-1/3" />
            <col className="w-1/3" />
            <col className="w-1/3" />
          </colgroup>

          <thead>
            <tr className="border-b border-gray-300 dark:border-gray-700">
              <th className="text-left px-6 py-3 text-gray-700 dark:text-gray-300 font-semibold">
                Date
              </th>
              <th className="text-left px-6 py-3 text-gray-700 dark:text-gray-300 font-semibold">
                Category
              </th>
              <th className="text-right px-6 py-3 text-gray-700 dark:text-gray-300 font-semibold">
                Amount
              </th>
            </tr>
          </thead>

          <tbody>
            {filteredTransactions.length === 0 ? (
              <tr>
                <td colSpan="3" className="text-center py-6">
                  No data
                </td>
              </tr>
            ) : (
              filteredTransactions.map((t, i) => (
                <tr
                  key={i}
                  className="border-b border-gray-200 dark:border-gray-700"
                >
                  {/* 🚨 SAME PADDING AS HEADER */}
                  <td className="px-6 py-3 text-left">
                    {t.date}
                  </td>

                  <td className="px-6 py-3 text-left">
                    {t.category}
                  </td>

                  <td
                    className={`px-6 py-3 text-right font-semibold tabular-nums ${
                      t.type === "income"
                        ? "text-green-500"
                        : "text-red-500"
                    }`}
                  >
                    {t.type === "income" ? "+" : "-"}₹{t.amount}
                  </td>
                </tr>
              ))
            )}
          </tbody>

        </table>
      </div>
    </div>
  );
}

export default Transactions;