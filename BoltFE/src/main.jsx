import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import App from "./App.jsx";
import UserHomePage from "./pages/userHomePage.jsx";
import "./index.css";
import AdminHome from "./pages/userTrackingPage.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/track-orders" element={<UserHomePage />} />
        <Route path="/user/tracking" element={<AdminHome />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
