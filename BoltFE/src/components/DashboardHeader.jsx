import { useState } from "react";
import { Download, RefreshCcw } from "lucide-react";
import PropTypes from "prop-types";
import "./css/DashboardHeader.css";

export default function DashboardHeader({ onRefresh, onExport, onRangeChange }) {
  const [selectedRange, setSelectedRange] = useState("today");
  const [customRange, setCustomRange] = useState({ start: "", end: "" });

  const handleRangeChange = (value) => {
    setSelectedRange(value);
    if (value !== "custom") {
      onRangeChange(value);
    } else if (customRange.start && customRange.end) {
      onRangeChange(customRange);
    }
  };

  const handleCustomDateChange = (key, value) => {
    const updatedRange = { ...customRange, [key]: value };
    setCustomRange(updatedRange);

    if (updatedRange.start && updatedRange.end) {
      onRangeChange(updatedRange);
    }
  };

  return (
    <div className="dashboard-header">
      <h1 className="dashboard-title">Delivery Performance Dashboard</h1>

      <div className="dashboard-controls">
        <select
          value={selectedRange}
          onChange={(e) => handleRangeChange(e.target.value)}
          className="dashboard-select"
        >
          <option value="today">Today</option>
          <option value="yesterday">Yesterday</option>
          <option value="last7Days">Last 7 Days</option>
          <option value="last30Days">Last 30 Days</option>
          <option value="custom">Custom Date Range</option>
        </select>

        {selectedRange === "custom" && (
          <>
            <input
              type="date"
              value={customRange.start}
              onChange={(e) => handleCustomDateChange("start", e.target.value)}
              className="dashboard-date-picker"
            />
            <input
              type="date"
              value={customRange.end}
              onChange={(e) => handleCustomDateChange("end", e.target.value)}
              className="dashboard-date-picker"
            />
          </>
        )}

        <button onClick={onRefresh} className="dashboard-button refresh">
          <RefreshCcw />
          Refresh
        </button>

        <button onClick={onExport} className="dashboard-button export">
          <Download />
          Export
        </button>
      </div>
    </div>
  );
}

DashboardHeader.propTypes = {
  onRefresh: PropTypes.func.isRequired,
  onExport: PropTypes.func.isRequired,
  onRangeChange: PropTypes.func.isRequired,
};
