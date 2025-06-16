import React, { useState, useEffect } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import './css/DateRangeFilter.css';

const quickPresets = [
  { label: 'Last 7 Days', value: 7 },
  { label: 'Last 14 Days', value: 14 },
  { label: 'Last 30 Days', value: 30 },
];

const DateRangeFilter = ({ onRangeSelect }) => {
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [selectedPreset, setSelectedPreset] = useState(7);

  useEffect(() => {
    applyPreset(7);
  }, []);

  const handleApply = () => {
    if (startDate && endDate) {
      setSelectedPreset(null);
      onRangeSelect({ startDate, endDate });
    }
  };

  const applyPreset = (days) => {
    const end = new Date();
    const start = new Date();
    start.setDate(end.getDate() - days);
    setStartDate(start);
    setEndDate(end);
    setSelectedPreset(days);
    onRangeSelect({ startDate: start, endDate: end });
  };

  return (
    <div className="date-range-filter">
      <label className="label">Select Date Range:</label>
      <div className="picker-group">
        <div className="picker-wrapper">
          <DatePicker
            selected={startDate}
            onChange={(date) => setStartDate(date)}
            selectsStart
            startDate={startDate}
            endDate={endDate}
            placeholderText="Start Date"
            className="datepicker"
          />
        </div>
        <div className="picker-wrapper">
          <DatePicker
            selected={endDate}
            onChange={(date) => setEndDate(date)}
            selectsEnd
            startDate={startDate}
            endDate={endDate}
            minDate={startDate}
            placeholderText="End Date"
            className="datepicker"
          />
        </div>
        <button onClick={handleApply} disabled={!startDate || !endDate} className="apply-button">
          Apply
        </button>
      </div>
      <div className="preset-group">
        {quickPresets.map(preset => (
          <button
            key={preset.value}
            onClick={() => applyPreset(preset.value)}
            className={`preset-button${selectedPreset === preset.value ? ' active' : ''}`}
          >
            {preset.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default DateRangeFilter;