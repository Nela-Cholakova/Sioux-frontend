import { useState, useEffect } from 'react';
import packageService from '../api/packageService.js'; // Use the correct API file
import './css/driverPackagesInfoPage.css';

const DriverPackagesInfo = () => {
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const driverId = 4; // TODO: Replace with actual logged-in driver ID

  useEffect(() => {
    const fetchPackages = async () => {
      setLoading(true);
      setError(null);
      try {
        // Fetch all packages from the backend
        const allPackages = await packageService.getAllPackages();
        // Filter packages assigned to this driver
        const driverPackages = allPackages.filter(
          pkg => pkg?.delivery?.driverId === driverId
        );
        setPackages(driverPackages);
      } catch (err) {
        setError('Failed to load packages.');
      } finally {
        setLoading(false);
      }
    };

    fetchPackages();
  }, [driverId]);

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
                    <span className="info-value">{pkg.deliveryAddress || pkg.delivery_address || 'N/A'}</span>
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