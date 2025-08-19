"use client";

import { ConfigProvider } from "antd";
import MainApp from "./components/MainApp";
import { AuthProvider } from "./contexts/AuthContext";
import { DataProvider } from "./contexts/DataContext";
import "./styles/globals.css";

// Ant Design theme configuration
const antdTheme = {
  token: {
    colorPrimary: "#0066cc",
    colorSuccess: "#059669",
    colorWarning: "#f59e0b",
    colorError: "#dc2626",
    colorInfo: "#3b82f6",
    borderRadius: 8,
    fontSize: 14,
    fontFamily:
      '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
    boxShadow:
      "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
  },
  components: {
    Button: {
      primaryShadow: "0 2px 0 rgba(0, 102, 204, 0.1)",
      dangerShadow: "0 2px 0 rgba(220, 38, 38, 0.1)",
    },
    Card: {
      actionsBg: "#f8fafc",
      headerBg: "#ffffff",
    },
    Table: {
      headerBg: "#f8fafc",
      headerColor: "#374151",
    },
    Menu: {
      itemBg: "transparent",
      itemSelectedBg: "#e2e8f0",
      itemSelectedColor: "#0066cc",
    },
  },
};

const App = () => {
  return (
    <ConfigProvider theme={antdTheme}>
      <AuthProvider>
        <DataProvider>
          <div className="min-h-screen bg-background">
            <MainApp />
          </div>
        </DataProvider>
      </AuthProvider>
    </ConfigProvider>
  );
};

export default App;
