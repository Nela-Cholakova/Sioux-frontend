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
import LogoutPage from "./pages/logoutPage.jsx"; 

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<App />}>
            <Route index element={<LoginPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/logout" element={<LogoutPage />} />
            <Route path="/track-orders" element={<UserHomePage />} />
            <Route path="/user/tracking/:id" element={<UserTracking />} />
            <Route path="/user/packages" element={<DriverPackagesInfo />} />
            <Route path="/user/request-package" element={<UserRequestPackageOrder />} />
            <Route path="/admin" element={<AdminPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  </React.StrictMode>
);

