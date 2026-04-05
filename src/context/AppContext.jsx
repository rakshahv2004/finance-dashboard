import { createContext, useContext, useState, useEffect } from "react";

const AppContext = createContext();

export function AppProvider({ children }) {
  // Role state (Admin / Viewer)
  const [role, setRole] = useState(
    localStorage.getItem("role") || "Viewer"
  );

  // Theme state (Light / Dark)
  const [theme, setTheme] = useState(
    localStorage.getItem("theme") || "light"
  );

  // Persist role
  useEffect(() => {
    localStorage.setItem("role", role);
  }, [role]);

  // Persist theme
  useEffect(() => {
    localStorage.setItem("theme", theme);
  }, [theme]);

  return (
    <AppContext.Provider value={{ role, setRole, theme, setTheme }}>
      {children}
    </AppContext.Provider>
  );
}

// Custom hook
export function useAppContext() {
  return useContext(AppContext);
}