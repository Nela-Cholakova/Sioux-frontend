import React from "react";

const DeliveryCard = ({ package: pkg, status }) => {
  const getStatusClass = (status) => {
    if (!status) return "";
    
    status = status.toLowerCase();
    if (status.includes("pending")) return "pending";
    if (status.includes("progress") || status.includes("transit")) return "in-transit";
    if (status.includes("delivered") || status.includes("completed")) return "delivered";
    return "";
  };

  return (
    <div className="package-card">
      <div className="package-card-header">
        <span className="package-id">Package #{pkg?.id}</span>
        <span className={`package-status ${getStatusClass(status)}`}>
          {status}
        </span>
      </div>

      <div className="package-content">
        <div className="info-row">
          <span className="info-label">From:</span>
          <span className="info-value">{pkg?.sender?.name}</span>
        </div>
        <div className="info-row">
          <span className="info-label">To:</span>
          <span className="info-value">{pkg?.receiver?.name}</span>
        </div>
        <div className="info-row">
          <span className="info-label">Address:</span>
          <span className="info-value">{pkg?.deliveryAddress}</span>
        </div>
        <div className="info-row">
          <span className="info-label">Weight:</span>
          <span className="info-value">{pkg?.weight} kg</span>
        </div>
        <img
            src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${window.location.origin}/union?packageId=${encodeURIComponent(pkg?.id)}`}
            alt="QR Code"
            className="info-qr"
        />
      </div>

      <div className="package-actions">
        <button className="action-button update-status">Update Status</button>
      </div>
    </div>
  );
};

export default DeliveryCard;