import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import { useAppContext } from "./context/AppContext";

function App() {
  const { theme } = useAppContext();

  return (
    <div className={theme === "dark" ? "dark" : ""}>
      <div className="flex bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-100">
        <Sidebar />

        <div className="flex-1 min-h-screen bg-gray-100 dark:bg-gray-800">
          <Navbar />
          <Dashboard />
        </div>
      </div>
    </div>
  );
}

export default App;