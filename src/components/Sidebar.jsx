function Sidebar() {
  return (
    <div className="w-64 min-h-screen bg-gray-900 text-white p-5 shadow-lg">
      <h2 className="text-2xl font-bold mb-6">Menu</h2>

      <ul className="space-y-4">
        <li className="hover:text-gray-300 cursor-pointer transition">
          Dashboard
        </li>
        <li className="hover:text-gray-300 cursor-pointer transition">
          Transactions
        </li>
        <li className="hover:text-gray-300 cursor-pointer transition">
          Insights
        </li>
      </ul>
    </div>
  );
}

export default Sidebar;