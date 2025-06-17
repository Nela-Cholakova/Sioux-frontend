import React from 'react';
import './css/DeliverySummary.css';

/**
 * DeliverySummary Component
 * Displays total and filtered delivery counts with loading states
 * @param {number} total - Total number of deliveries
 * @param {number} filtered - Number of filtered deliveries
 * @param {boolean} loading - Loading state indicator
 */
const DeliverySummary = ({ total, filtered, loading = false }) => {
  return (
    <div className="summary-container">
      {/* Total deliveries card */}
      <div className="summary-card">
        <h2>Total Deliveries</h2>
        <p>{loading ? 'Loading...' : total || 0}</p>
      </div>
      
      {/* Filtered deliveries card - shows faded when no filter applied */}
      <div className={`summary-card ${filtered === 0 && !loading ? 'fade' : ''}`}>
        <h2>Filtered Deliveries</h2>
        <p>{loading ? 'Loading...' : filtered || 0}</p>
      </div>
    </div>
  );
};

export default DeliverySummary;