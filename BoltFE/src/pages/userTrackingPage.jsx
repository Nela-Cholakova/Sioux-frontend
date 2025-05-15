import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import deliveryService from '../service/deliveryService';
import './css/userTracking.css';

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
  const deliveryId = parseInt(id);
  const [delivery, setDelivery] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    deliveryService.getDeliveryStatus(deliveryId)
      .then(data => {
        setDelivery(data);
        setLoading(false);
      })
      .catch(error => {
        console.error("Failed to load delivery status", error);
        setLoading(false);
      });
  }, [deliveryId]);

  if (loading) return <div className="tracking-page">Loading...</div>;
  if (!delivery) return <div className="tracking-page">No delivery data found.</div>;

  const pkg = delivery.packages?.[0];
  const progress = delivery.status === "PENDING" ? 20 :
                   delivery.status === "IN_PROGRESS" ? 60 :
                   delivery.status === "DELIVERED" ? 100 : 0;

  return (
    <div className="page-background">
      <div className="tracking-page">
        <div className="tracking-header">
          <h1>Package Tracking</h1>
          <button className="add-button">+ Add</button>
        </div>

        <div className="tracking-status">
          <span className="status-label">Status:</span>
          <span className="status-value">{delivery.status}</span>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${progress}%` }}></div>
          </div>
        </div>

        <div className="info-box">
          <div><strong>Sender:</strong> {pkg?.sender?.name}</div>
          <div><strong>Receiver:</strong> {pkg?.receiver?.name}</div>
          <div><strong>Delivery Address:</strong> {pkg?.deliveryAddress}</div>
        </div>

        <div className="update-timeline">
          <h3>Delivery Updates</h3>
          <ul>
            <li>
              <span className="update-time">Now</span>
              <span className="update-msg">Current status: {delivery.status}</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ShippingProgress;