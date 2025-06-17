import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import packageService from '../api/packageService.js';
import './css/userTrackingPage.css';

const ShippingProgress = () => {
const { id: packageId } = useParams();
  const [userPackage, setPackage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);


  useEffect(() => {
    const fetchPackage = async () => {
      try {
        const data = await packageService.getPackage(packageId);
        if (!data) {
          setError("Package not found. It may have been deleted or doesn't exist.");
        } else {
          setPackage(data);
        }
      } catch (error) {
        console.error("Failed to load package information", error);
        setError("Failed to load package information. Please try again or contact support if the problem persists.");
      } finally {
        setLoading(false);
      }
    };

    if (packageId) {
      fetchPackage();
    } else {
      setError("No package ID provided.");
      setLoading(false);
    }
  }, [packageId]);

  const getStatusClass = (status) => {
    if (!status) return "";
    const lowered = status.toLowerCase();
    if (lowered.includes("pending")) return "pending";
    if (lowered.includes("progress") || lowered.includes("transit")) return "in-transit";
    if (lowered.includes("delivered") || lowered.includes("completed")) return "delivered";
    return "";
  };

  const getStatusText = (status) => {
    if (!status) return "Unknown";
    return status
      .split('_')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join(' ');
  };

  const calculateProgress = (status) => {
    if (!status) return 0;
    const lowered = status.toLowerCase();
    if (lowered.includes("pending")) return 25;
    if (lowered.includes("progress") || lowered.includes("transit")) return 75;
    if (lowered.includes("delivered") || lowered.includes("completed")) return 100;
    return 0;
  };

  return (
    <div className="tracking-page-container">
      <div className="page-header">
        <Link to="/track-orders" className="back-link">
          &larr; Back to Orders
        </Link>
        <h1>Package Tracking</h1>
      </div>

      {loading ? (
        <div className="loading">Loading tracking information...</div>
      ) : error ? (
        <div className="error">{error}</div>
      ) : !userPackage ? (
        <div className="no-data">No package information found.</div>
      ) : (
        <div className="tracking-content">
          <div className="tracking-card">
            <div className="tracking-order-number">
              Order #{userPackage.orderNumber || userPackage.id}
            </div>

            <div className="tracking-status-section">
              <div className="status-header">
                <span className="status-label">Current Status</span>
                <span className={`status-badge ${getStatusClass(userPackage.status)}`}>
                  {getStatusText(userPackage.status)}
                </span>
              </div>
            </div>

            <div className="tracking-details">
              <h3>Package Details</h3>
              <div className="package-info">
                <div className="info-row">
                  <span className="info-label">From:</span>
                  <span className="info-value">{userPackage.sender?.name || 'N/A'}</span>
                </div>

                <div className="info-row">
                  <span className="info-label">To:</span>
                  <span className="info-value">{userPackage.receiver?.name || 'N/A'}</span>
                </div>

                <div className="info-row">
                  <span className="info-label">Delivery Lab:</span>
                  <span className="info-value">{userPackage.deliveryLab?.name || 'N/A'}</span>
                </div>

                <div className="info-row">
                  <span className="info-label">Lab Address:</span>
                  <span className="info-value">{userPackage.deliveryLab?.address || 'N/A'}</span>
                </div>

                <div className="info-row">
                  <span className="info-label">Weight:</span>
                  <span className="info-value">{userPackage.weight || 0} kg</span>
                </div>

                <div className="info-row">
                  <span className="info-label">Created:</span>
                  <span className="info-value">
                    {userPackage.createdAt ? new Date(userPackage.createdAt).toLocaleDateString() : 'N/A'}
                  </span>
                </div>
              </div>
            </div>

            <div className="delivery-timeline">
              <h3>Delivery Timeline</h3>
              <ul className="timeline">
                <li className={`timeline-item ${userPackage.status === 'PENDING' ? 'active' : userPackage.status === 'IN_TRANSIT' || userPackage.status === 'DELIVERED' ? 'completed' : ''}`}>
                  <div className="timeline-marker"></div>
                  <div className="timeline-content">
                    <p className="timeline-date">Order Pending</p>
                    <p className="timeline-text">Your package is being processed</p>
                  </div>
                </li>

                <li className={`timeline-item ${userPackage.status === 'IN_TRANSIT' ? 'active' : userPackage.status === 'DELIVERED' ? 'completed' : ''}`}>
                  <div className="timeline-marker"></div>
                  <div className="timeline-content">
                    <p className="timeline-date">In Transit</p>
                    <p className="timeline-text">Your package is on the way</p>
                  </div>
                </li>

                <li className={`timeline-item ${userPackage.status === 'DELIVERED' ? 'active' : ''}`}>
                  <div className="timeline-marker"></div>
                  <div className="timeline-content">
                    <p className="timeline-date">Delivered</p>
                    <p className="timeline-text">Your package has been delivered</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ShippingProgress;