import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import App from "./App.jsx";
import UserHomePage from "./pages/userHomePage.jsx";
import AdminPage from "./pages/adminPage.jsx";
import "./index.css";
import EmployeePickupRequest from "./pages/userRequestPackageOrderPage.jsx";
import UserTracking from "./pages/userTrackingPage.jsx";
import DriverPackagesInfo from "./pages/driverPackagesInfoPage.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/track-orders" element={<UserHomePage />} />
          <Route path="/user-create-package-order" element={<EmployeePickupRequest />} />
        <Route path="/user/tracking/:id" element={<UserTracking />} />
        <Route path="/user/packages" element={<DriverPackagesInfo />} />
        <Route path="/admin" element={<AdminPage/>} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
