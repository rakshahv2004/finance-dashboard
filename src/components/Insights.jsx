import data from "../data/transactions";

function Insights() {
  const expenses = data.filter((t) => t.type === "expense");

  const totalExpense = expenses.reduce((acc, t) => acc + t.amount, 0);

  // Category breakdown
  const categoryMap = {};
  expenses.forEach((t) => {
    categoryMap[t.category] =
      (categoryMap[t.category] || 0) + t.amount;
  });

  const highestCategory =
    Object.keys(categoryMap).length > 0
      ? Object.keys(categoryMap).reduce((a, b) =>
          categoryMap[a] > categoryMap[b] ? a : b
        )
      : "N/A";

  // 🔥 Monthly comparison (mock logic)
  const thisMonth = 5000;
  const lastMonth = 4000;

  const comparison =
    thisMonth > lastMonth
      ? "increased 📈"
      : "decreased 📉";

  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border">
      <h2 className="text-lg font-semibold mb-4 text-gray-800 dark:text-white">
        Insights
      </h2>

      {expenses.length === 0 ? (
        <p className="text-gray-500">No data available</p>
      ) : (
        <ul className="space-y-3 text-gray-700 dark:text-gray-300">

          <li>
            💸 Total Expenses: <strong>₹{totalExpense}</strong>
          </li>

          <li>
            🔥 Highest Spending Category:{" "}
            <strong>{highestCategory}</strong>
          </li>

          <li>
            📊 Spending has <strong>{comparison}</strong> compared to last month
          </li>

          <li>
            💡 Tip: Try reducing spending on{" "}
            <strong>{highestCategory}</strong> to save more.
          </li>

        </ul>
      )}
    </div>
  );
}

export default Insights;