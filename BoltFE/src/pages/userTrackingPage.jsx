import { useState, useEffect } from 'react';
import { useParams, useLocation, Link } from 'react-router-dom';
import deliveryAPI from '../api/deliveryAPI.js';
import './css/userTrackingPage.css';

// const mockPackage = {
//     status: 'On Route',
//     sender: 'Sioux Lab 1, Eindhoven',
//     receiver: 'Sioux Lab 2',
//     progress: 80,
//     updates: [
//       { time: '08:00 AM', message: 'Out for delivery' },
//       { time: '06:30 AM', message: 'Arrived at regional hub' },
//       { time: '04:00 AM', message: 'Package picked up from Sioux Lab 1' },
//     ]
// };

const ShippingProgress = () => {
  const { id } = useParams();
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const packageId = searchParams.get('packageId');
  const deliveryId = parseInt(id);
  const [delivery, setDelivery] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDelivery = async () => {
      try {
        const data = await deliveryAPI.getDeliveryById(deliveryId);
        if (!data) {
          setError("Delivery not found. This delivery might have been deleted or might not exist.");
        } else {
          setDelivery(data);
          
          // If we have a packageId, find the specific package in the delivery
          if (packageId && data && data.packages) {
            const targetPackage = data.packages.find(p => p.id === parseInt(packageId));
            if (targetPackage) {
              // Set the first package to be the one that was clicked
              data.packages = [targetPackage, ...data.packages.filter(p => p.id !== parseInt(packageId))];
            }
          }
        }
        setLoading(false);
      } catch (error) {
        console.error("Failed to load delivery status", error);
        setError("Failed to load delivery information. Please try again or contact support if the problem persists.");
        setLoading(false);
      }
    };

    fetchDelivery();
  }, [deliveryId, packageId]);

  // Helper function to get status class
  const getStatusClass = (status) => {
    if (!status) return "";
    
    status = status.toLowerCase();
    if (status.includes("pending")) return "pending";
    if (status.includes("progress") || status.includes("transit")) return "in-transit";
    if (status.includes("delivered") || status.includes("completed")) return "delivered";
    return "";
  };

  // Helper function to get formatted status text
  const getStatusText = (status) => {
    if (!status) return "Unknown";
    
    // Replace underscores with spaces and capitalize each word
    return status.split('_')
      .map(word => word.charAt(0) + word.slice(1).toLowerCase())
      .join(' ');
  };

  // Calculate progress percentage based on status
  const calculateProgress = (status) => {
    if (!status) return 0;
    
    status = status.toLowerCase();
    if (status.includes("pending")) return 25;
    if (status.includes("progress") || status.includes("transit")) return 75;
    if (status.includes("delivered") || status.includes("completed")) return 100;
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
      ) : !delivery ? (
        <div className="no-data">No delivery information found.</div>
      ) : (
        <div className="tracking-content">
          <div className="tracking-card">
            <div className="tracking-order-number">
              Order #{delivery.orderNumber || deliveryId}
            </div>
          
            <div className="tracking-status-section">
              <div className="status-header">
                <span className="status-label">Current Status</span>
                <span className={`status-badge ${getStatusClass(delivery.status)}`}>
                  {getStatusText(delivery.status)}
                </span>
              </div>
              
              <div className="progress-container">
                <div className="progress-bar">
                  <div 
                    className="progress-fill" 
                    style={{ width: `${calculateProgress(delivery.status)}%` }}
                  ></div>
                </div>
                
                <div className="progress-labels">
                  <span className="progress-step">Order Placed</span>
                  <span className="progress-step">In Transit</span>
                  <span className="progress-step">Delivered</span>
                </div>
              </div>
            </div>
            
            <div className="tracking-details">
              <h3>Package Details</h3>
              
              {delivery.packages && delivery.packages.length > 0 ? (
                <div className="package-info">
                  <div className="info-row">
                    <span className="info-label">From:</span>
                    <span className="info-value">{delivery.packages[0]?.sender?.name || 'N/A'}</span>
                  </div>
                  
                  <div className="info-row">
                    <span className="info-label">To:</span>
                    <span className="info-value">{delivery.packages[0]?.receiver?.name || 'N/A'}</span>
                  </div>
                  
                  <div className="info-row">
                    <span className="info-label">Address:</span>
                    <span className="info-value">{delivery.packages[0]?.deliveryAddress || 'N/A'}</span>
                  </div>
                  
                  <div className="info-row">
                    <span className="info-label">Weight:</span>
                    <span className="info-value">{delivery.packages[0]?.weight || 0} kg</span>
                  </div>
                </div>
              ) : (
                <div className="no-package-info">No package details available</div>
              )}
            </div>
            
            <div className="delivery-timeline">
              <h3>Delivery Timeline</h3>
              <ul className="timeline">
                <li className="timeline-item active">
                  <div className="timeline-marker"></div>
                  <div className="timeline-content">
                    <p className="timeline-date">Current Status</p>
                    <p className="timeline-text">{getStatusText(delivery.status)}</p>
                  </div>
                </li>
                
                <li className="timeline-item">
                  <div className="timeline-marker"></div>
                  <div className="timeline-content">
                    <p className="timeline-date">Order Created</p>
                    <p className="timeline-text">Your order has been received</p>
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