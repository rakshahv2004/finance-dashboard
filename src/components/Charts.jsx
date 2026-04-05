import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

const lineData = [
  { date: "Apr 1", balance: 5000 },
  { date: "Apr 2", balance: 4800 },
  { date: "Apr 3", balance: 5800 },
  { date: "Apr 4", balance: 5500 },
];

const pieData = [
  { name: "Food", value: 400 },
  { name: "Shopping", value: 300 },
  { name: "Bills", value: 300 },
];

const COLORS = ["#22c55e", "#f59e0b", "#ef4444"];

function Charts() {
  const total = pieData.reduce((acc, item) => acc + item.value, 0);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

      {/* Line Chart */}
      <div className="bg-white dark:bg-gray-800 p-5 rounded-xl shadow">
        <h3 className="mb-4 font-semibold">Balance Trend</h3>

        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={lineData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis tickFormatter={(v) => `₹${v / 1000}K`} />
            <Tooltip />
            <Line type="monotone" dataKey="balance" strokeWidth={3} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Pie Chart */}
      <div className="bg-white dark:bg-gray-800 p-5 rounded-xl shadow">
        <h3 className="mb-4 font-semibold">Spending Breakdown</h3>

        <ResponsiveContainer width="100%" height={250}>
          <PieChart>
            <Pie data={pieData} dataKey="value" innerRadius={60} outerRadius={90}>
              {pieData.map((entry, i) => (
                <Cell key={i} fill={COLORS[i]} />
              ))}
            </Pie>

            {/* CENTER TEXT */}
            <text x="50%" y="50%" textAnchor="middle" dominantBaseline="middle">
              ₹{total}
            </text>
          </PieChart>
        </ResponsiveContainer>

        {/* LEGEND */}
        <div className="mt-4 space-y-1">
          {pieData.map((item, i) => (
            <div key={i} className="flex items-center gap-2 text-sm">
              <span className="w-3 h-3 rounded-full"
                style={{ backgroundColor: COLORS[i] }}></span>
              {item.name}: ₹{item.value}
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}

export default Charts;