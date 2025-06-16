import React from 'react';
import './css/DeliverySummary.css';

const DeliverySummary = ({ total, filtered }) => {
  return (
    <div className="summary-container">
      <div className="summary-card">
        <h2>Total Deliveries</h2>
        <p>{total}</p>
      </div>
      <div className="summary-card fade">
        <h2>Filtered Deliveries</h2>
        <p>{filtered}</p>
      </div>
    </div>
  );
};

export default DeliverySummary;