import React from 'react';
import './css/TimeframeFilter.css';

const TimeframeFilter = ({ onChange }) => {
  return (
    <div className="filter-container">
      <label htmlFor="timeframe">Filter by timeframe: </label>
      <select id="timeframe" onChange={(e) => onChange(e.target.value)}>
        <option value="7">Last 7 Days</option>
        <option value="30">Last 30 Days</option>
        <option value="90">Last 90 Days</option>
        <option value="all">All Time</option>
      </select>
    </div>
  );
};

export default TimeframeFilter;
