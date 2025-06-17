import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from './components/AuthContext';
import App from "./App.jsx";
import UserHomePage from "./pages/userHomePage.jsx";
import AdminPage from "./pages/adminPage.jsx";
import "./index.css";
import EmployeePickupRequest from "./pages/userRequestPackageOrderPage.jsx";
import UserTracking from "./pages/userTrackingPage.jsx";
import DriverPackagesInfo from "./pages/driverPackagesInfoPage.jsx";
import UserRequestPackageOrder from "./pages/userRequestPackageOrderPage.jsx";
import LoginPage from "./pages/loginPage.jsx";
import UnionPage from "./pages/unionPage.jsx";
import LogoutPage from "./pages/logoutPage.jsx";
import PlainLayout from './components/PlainLayout';
import Statistics from './pages/AdminDashboard.jsx'
import ProtectedRoute from "./components/Protection.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Routes with no Header/Footer (login, logout) */}
          <Route element={<PlainLayout />}>
            <Route path="/" element={<LoginPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/logout" element={<LogoutPage />} />
          </Route>

          {/* Routes with full layout */}
          <Route element={<App />}>

            {/* EMPLOYEE routes */}
            <Route
              path="/track-orders"
              element={<ProtectedRoute element={UserHomePage} allowedRoles={["EMPLOYEE"]} />}
            />
            <Route
              path="/user/tracking/:id"
              element={<ProtectedRoute element={UserTracking} allowedRoles={["EMPLOYEE"]} />}
            />
            <Route
              path="/user/request-package"
              element={<ProtectedRoute element={UserRequestPackageOrder} allowedRoles={["EMPLOYEE"]} />}
            />

            {/* DRIVER routes */}
            <Route
              path="/user/packages"
              element={<ProtectedRoute element={DriverPackagesInfo} allowedRoles={["DRIVER"]} />}
            />

            {/* MANAGER routes */}
            <Route
              path="/admin"
              element={<ProtectedRoute element={AdminPage} allowedRoles={["MANAGER"]} />}
            />
            <Route
              path="/statistics"
              element={<ProtectedRoute element={Statistics} allowedRoles={["MANAGER"]} />}
            />

            {/* UNION (shared/manager) */}
            <Route
              path="/union"
              element={<ProtectedRoute element={UnionPage} allowedRoles={["MANAGER", "DRIVER"]} />}
            />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  </React.StrictMode>
);

