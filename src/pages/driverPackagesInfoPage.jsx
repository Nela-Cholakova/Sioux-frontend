import { useState, useEffect } from 'react';
import packageService from '../api/deliveryService.js'
import './css/driverPackagesInfoPage.css';

// Mock data
const mockPackages = [
  {
    id: 1,
    sender: { name: "John Doe", id: 1 },
    receiver: { name: "Jane Smith", id: 2 },
    deliveryAddress: "123 Main St, Eindhoven",
    weight: 2.5,
    delivery: {
      status: "IN_PROGRESS",
      driverId: 4
    }
  },
  {
    id: 2,
    sender: { name: "Alice Johnson", id: 3 },
    receiver: { name: "Bob Wilson", id: 4 },
    deliveryAddress: "456 Elm St, Eindhoven",
    weight: 1.8,
    delivery: {
      status: "PENDING",
      driverId: 4
    }
  },
  {
    id: 3,
    sender: { name: "Sarah Connor", id: 5 },
    receiver: { name: "Mike Thompson", id: 6 },
    deliveryAddress: "789 Oak St, Eindhoven",
    weight: 3.2,
    delivery: {
      status: "DELIVERED",
      driverId: 4
    }
  }
];

const DriverPackagesInfo = () => {
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const driverId = 4;

  useEffect(() => {
    // Simulate API call with setTimeout
    setTimeout(() => {
      const driverPackages = mockPackages
        .filter(pkg => pkg?.delivery?.driverId === driverId)
        .map(pkg => ({
          ...pkg,
          delivery: pkg.delivery || { status: 'UNKNOWN' }
        }));
      setPackages(driverPackages);
      setLoading(false);
    }, 1000);
  }, []); 

  // Status mapping for consistent styling
  const getStatusClass = (status) => {
    if (!status) return "";
    
    status = status.toLowerCase();
    if (status.includes("pending")) return "pending";
    if (status.includes("progress") || status.includes("transit")) return "in-transit";
    if (status.includes("delivered") || status.includes("completed")) return "delivered";
    return "";
  };

  return (
    <div className="driver-packages-page">
      <div className="page-header">
        <h1>My Packages</h1>
      </div>

      {loading ? (
        <div className="loading">Loading packages...</div>
      ) : error ? (
        <div className="error">{error}</div>
      ) : !packages.length ? (
        <div className="no-packages">No packages assigned to you at this time.</div>
      ) : (
        <div className="packages-container">
          <div className="packages-list">
            {packages.map((pkg) => (
              <div key={pkg.id} className="package-card">
                <div className="package-card-header">
                  <span className="package-id">Package #{pkg.id}</span>
                  <span className={`package-status ${getStatusClass(pkg.delivery?.status)}`}>
                    {pkg.delivery?.status}
                  </span>
                </div>
                
                <div className="package-content">
                  <div className="info-row">
                    <span className="info-label">From:</span> 
                    <span className="info-value">{pkg.sender?.name}</span>
                  </div>
                  <div className="info-row">
                    <span className="info-label">To:</span> 
                    <span className="info-value">{pkg.receiver?.name}</span>
                  </div>
                  <div className="info-row">
                    <span className="info-label">Address:</span> 
                    <span className="info-value">{pkg.deliveryAddress}</span>
                  </div>
                  <div className="info-row">
                    <span className="info-label">Weight:</span> 
                    <span className="info-value">{pkg.weight} kg</span>
                  </div>
                </div>
                
                <div className="package-actions">
                  <button className="action-button update-status">Update Status</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default DriverPackagesInfo;