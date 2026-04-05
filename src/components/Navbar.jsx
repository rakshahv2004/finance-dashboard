import { useAppContext } from "../context/AppContext";

function Navbar() {
  const { role, setRole, theme, setTheme } = useAppContext();

  return (
    <div className="w-full bg-white dark:bg-gray-800 shadow px-6 py-4 flex justify-between items-center border-b">
      
      {/* Title */}
      <h1 className="text-2xl font-bold text-gray-700 dark:text-white">
        Finance Dashboard
      </h1>

      <div className="flex items-center gap-4">
        
        {/* Role Selector */}
        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="border px-3 py-1 rounded dark:bg-gray-700 dark:text-white"
        >
          <option value="Viewer">Viewer</option>
          <option value="Admin">Admin</option>
        </select>

        {/* Dark Mode Toggle */}
        <button
          onClick={() =>
            setTheme(theme === "light" ? "dark" : "light")
          }
          className="border px-3 py-1 rounded dark:bg-gray-700 dark:text-white"
        >
          {theme === "light" ? "🌙 Dark" : "☀️ Light"}
        </button>

      </div>
    </div>
  );
}

export default Navbar;