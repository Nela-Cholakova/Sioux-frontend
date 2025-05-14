import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import App from "./App.jsx";
import UserHomePage from "./pages/userHomePage.jsx";
import UserTrackingPage from "./pages/userTrackingPage.jsx";
import AdminPage from "./pages/adminPage.jsx";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/track-orders" element={<UserHomePage />} />
        <Route path="/user/tracking" element={<UserTrackingPage />} />
        <Route path="/admin" element={<AdminPage/>} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
