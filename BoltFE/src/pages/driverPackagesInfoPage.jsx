import { useState, useEffect } from 'react';
import deliveryAPI from '../api/deliveryAPI.js';
import './css/driverPackagesInfoPage.css';

const DRIVER_ID = 1; // TODO: Replace with actual logged-in driver ID

const DriverPackagesInfo = () => {
  const [deliveries, setDeliveries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [expandedDelivery, setExpandedDelivery] = useState(null);

  useEffect(() => {
    const fetchDeliveries = async () => {
      setLoading(true);
      setError(null);
      try {
        const allDeliveries = await deliveryAPI.getAllDeliveries();
        // Filter by driver and exclude delivered/completed
        const driverDeliveries = allDeliveries.filter(
          delivery =>
            delivery.driverId === DRIVER_ID &&
            delivery.status &&
            !delivery.status.toLowerCase().includes('delivered') &&
            !delivery.status.toLowerCase().includes('completed')
        );
        setDeliveries(driverDeliveries);
      } catch (err) {
        setError('Failed to load deliveries.');
      } finally {
        setLoading(false);
      }
    };
    fetchDeliveries();
  }, []);

  const getStatusClass = (status) => {
    if (!status) return "";
    status = status.toLowerCase();
    if (status.includes("pending")) return "pending";
    if (status.includes("progress") || status.includes("transit")) return "in-transit";
    if (status.includes("delivered") || status.includes("completed")) return "delivered";
    if (status.includes("cancelled")) return "cancelled";
    return "";
  };

  const handleDeliveryClick = (delivery) => {
    setExpandedDelivery(expandedDelivery && expandedDelivery.id === delivery.id ? null : delivery);
  };

  return (
    <div className="driver-packages-page">
      <div className="page-header">
        <h1>My Deliveries</h1>
      </div>
      {loading ? (
        <div className="loading">Loading deliveries...</div>
      ) : error ? (
        <div className="error">{error}</div>
      ) : deliveries.length === 0 ? (
        <div className="no-packages">No deliveries assigned to you at this time.</div>
      ) : (
        <div className="deliveries-grid">
          {deliveries.map((delivery) => (
            <div
              key={delivery.id}
              className={`delivery-card${expandedDelivery && expandedDelivery.id === delivery.id ? ' expanded' : ''}`}
              onClick={() => handleDeliveryClick(delivery)}
              style={{ cursor: 'pointer' }}
            >
              <div className="delivery-card-header">
                <span className="delivery-id">Order #{delivery.orderNumber || delivery.id}</span>
                <span className={`delivery-status ${getStatusClass(delivery.status)}`}>
                  {delivery.status}
                </span>
              </div>
              <div className="delivery-summary">
                <div className="info-row">
                  <span className="info-label">Destination:</span>
                  <span className="info-value">{delivery.lab?.name || 'N/A'}</span>
                </div>
                <div className="info-row">
                  <span className="info-label">Packages:</span>
                  <span className="info-value">{delivery.packages?.length || 0}</span>
                </div>
              </div>
              {expandedDelivery && expandedDelivery.id === delivery.id && (
                <div className="detail-section">
                  <h3>Packages ({delivery.packages?.length || 0})</h3>
                  {delivery.packages && delivery.packages.length > 0 ? (
                    <ul className="packages-list">
                      {delivery.packages.map((pkg, index) => (
                        <li key={index} className="package-item">
                          <div className="package-header">
                            <span className="package-weight">{pkg.weight} kg</span>
                            <span className={`package-status ${getStatusClass(pkg.status)}`}>
                              {pkg.status}
                            </span>
                          </div>
                          <div className="package-details">
                            <div className="detail-row">
                              <span className="detail-label">From:</span>
                              <span>{pkg.sender?.name || 'Unknown'}</span>
                            </div>
                            <div className="detail-row">
                              <span className="detail-label">To:</span>
                              <span>{pkg.receiver?.name || 'Unknown'}</span>
                            </div>
                            <div className="detail-row">
                              <span className="detail-label">Address:</span>
                              <span>{pkg.deliveryAddress || pkg.delivery_address || 'N/A'}</span>
                            </div>
                          </div>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <div className="no-packages">No packages found</div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default DriverPackagesInfo;