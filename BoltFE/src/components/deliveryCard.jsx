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

  const packageStatus = pkg?.status || status;

  // Handle update status button click
  const handleUpdateStatus = () => {
    if (pkg?.id) {
      // Get the current URL and add packageId parameter
      const currentUrl = new URL(window.location);
      currentUrl.searchParams.set('packageId', pkg.id);
      
      // Force a page refresh by changing window.location.href
      window.location.href = currentUrl.toString();
    }
  };

  return (
    <div className="package-card">
      <div className="package-card-header">
        <span className="package-id">Package #{pkg?.id}</span>
        <span className={`package-status ${getStatusClass(packageStatus)}`}>
          {packageStatus}
        </span>
      </div>

      <div className="package-content">
        <div className="info-row">
          <span className="info-label">Location:</span>
          <span className="info-value">{pkg?.deliveryLab?.location || 'N/A'}</span>
        </div>
        <div className="info-row">
          <span className="info-label">Address:</span>
          <span className="info-value">{pkg?.deliveryLab?.address || 'N/A'}</span>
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
        <button 
          className="action-button update-status"
          onClick={handleUpdateStatus}
          disabled={!pkg?.id}
        >
          Update Status
        </button>
      </div>
    </div>
  );
};

export default DeliveryCard;