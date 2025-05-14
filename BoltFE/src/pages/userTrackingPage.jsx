import React from 'react';
import '../components/css/userTrackingComponent.css';

const mockPackage = {
    status: 'On Route',
    sender: 'Sioux Lab 1, Eindhoven',
    receiver: 'Sioux Lab 2',
    progress: 80,
    updates: [
      { time: '08:00 AM', message: 'Out for delivery' },
      { time: '06:30 AM', message: 'Arrived at regional hub' },
      { time: '04:00 AM', message: 'Package picked up from Sioux Lab 1' },
    ]
};

const ShippingProgress = () => {
  return (
    <div className="page-background">
      <div className="tracking-page">
        <div className="tracking-header">
          <h1>Package Tracking</h1>
          <button className="add-button">+ Add</button>
        </div>

        <div className="tracking-status">
          <span className="status-label">Status:</span>
          <span className="status-value">{mockPackage.status}</span>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${mockPackage.progress}%` }}></div>
          </div>
        </div>

        <div className="info-box">
          <div><strong>Sender:</strong> {mockPackage.sender}</div>
          <div><strong>Receiver:</strong> {mockPackage.receiver}</div>
        </div>

        <div className="update-timeline">
          <h3>Delivery Updates</h3>
          <ul>
            {mockPackage.updates.map((item, index) => (
              <li key={index}>
                <span className="update-time">{item.time}</span>
                <span className="update-msg">{item.message}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ShippingProgress;