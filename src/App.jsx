import React, { useState, useEffect } from "react";
import { ConfigProvider, message } from "antd";
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from "react-router-dom";
import HomePage from "./pages/HomePage";
import ProductDetailPage from "./pages/ProductDetailPage";
import Cart from "./pages/Cart";
// import LoginPage from "./pages/LoginPage"; // Assume you have a login page
import "./App.css";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import MyOrder from "./pages/MyOrder";

// Auth protection component
const ProtectedRoute = ({ children }) => {
  const location = useLocation();
  const token = localStorage.getItem("accessToken");

  if (!token) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
};

// Login route component (redirects to home if already authenticated)
const AuthRoute = ({ children }) => {
  const token = localStorage.getItem("accessToken");

  if (token) {
    return <Navigate to="/home" replace />;
  }

  return children;
};

// App routes with authentication logic
function AppRoutes() {
  const [messageApi, contextHolder] = message.useMessage();
  // Check token on initial load
  useEffect(() => {
    const token = localStorage.getItem("accessToken");

    if (token && window.location.pathname === "/") {
      window.location.href = "/home";
    } else if (!token && !window.location.pathname.includes("/login")) {
      window.location.href = "/login";
    }
  }, []);

  return (
    <div className="App">
      {contextHolder}
      <Routes>
        <Route
          path="/login"
          element={<AuthRoute>{<LoginPage messageApi={messageApi} />}</AuthRoute>}
        />
        <Route
          path="/register"
          element={<AuthRoute>{<RegisterPage messageApi={messageApi} />}</AuthRoute>}
        />

        <Route
          path="/home"
          element={
            <ProtectedRoute>
              <HomePage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/chi-tiet-san-pham/:id"
          element={
            <ProtectedRoute>
              <ProductDetailPage messageApi={messageApi} />
            </ProtectedRoute>
          }
        />
        <Route
          path="/gio-hang"
          element={
            <ProtectedRoute>
              <Cart messageApi={messageApi} />
            </ProtectedRoute>
          }
        />

        <Route
          path="/my-orders"
          element={
            <ProtectedRoute>
              <MyOrder messageApi={messageApi} />
            </ProtectedRoute>
          }
        />

        <Route
          path="*"
          element={
            localStorage.getItem("accessToken") ? (
              <Navigate to="/home" replace />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
      </Routes>
    </div>
  );
}

function App() {
  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: "#1890ff",
          borderRadius: 8,
          colorSuccess: "#52c41a",
          colorWarning: "#faad14",
          colorError: "#ff4d4f",
          fontFamily:
            '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
        },
        components: {
          Button: {
            borderRadius: 8,
            controlHeight: 40,
          },
          Input: {
            borderRadius: 8,
            controlHeight: 40,
          },
          Card: {
            borderRadius: 12,
          },
        },
      }}
    >
      <Router>
        <AppRoutes />
      </Router>
    </ConfigProvider>
  );
}

export default App;
