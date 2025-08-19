// import { AntdRegistry } from '@ant-design/nextjs-registry';
import { ConfigProvider } from "antd";
import "antd/dist/reset.css";
import "../styles/globals.css"; // Fixed path to actual CSS file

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

export const metadata = {
  title: {
    template: "%s | Healthcare Plus GP Surgery",
    default: "Healthcare Plus GP Surgery - Complete Medical Care Management",
  },
  description:
    "Professional GP Surgery management system with patient portal, doctor panel, and admin dashboard. Book appointments, manage medical records, and access healthcare services.",
  keywords: [
    "healthcare",
    "gp surgery",
    "medical",
    "appointments",
    "patient portal",
    "doctor panel",
  ],
  authors: [{ name: "Healthcare Plus Team" }],
  viewport: "width=device-width, initial-scale=1",
  robots: "index, follow",
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta name="theme-color" content="#0066cc" />
      </head>
      <body className="antialiased">
        <ConfigProvider theme={antdTheme}>
          <div id="root" className="min-h-screen bg-background">
            {children}
          </div>
        </ConfigProvider>
      </body>
    </html>
  );
}
