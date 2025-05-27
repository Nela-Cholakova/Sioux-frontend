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
            <Route path="/track-orders" element={<UserHomePage />} />
            <Route path="/user/tracking/:id" element={<UserTracking />} />
            <Route path="/user/packages" element={<DriverPackagesInfo />} />
            <Route path="/user/request-package" element={<UserRequestPackageOrder />} />
            <Route path="/admin" element={<AdminPage />} />
            <Route path="/union" element={<UnionPage />}/>
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  </React.StrictMode>
);

