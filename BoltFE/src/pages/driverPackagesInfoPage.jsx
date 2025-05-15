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

  if (loading) return <div className="packages-page">Loading...</div>;
  if (error) return <div className="packages-page">Error: {error}</div>;
  if (!packages.length) return <div className="packages-page">No packages assigned.</div>;

  return (
    <div className="page-background">
      <div className="packages-page">
        <div className="packages-header">
          <h1>My Packages</h1>
        </div>

        <div className="packages-list">
          {packages.map((pkg) => (
            <div key={pkg.id} className="package-card">
              <div className="package-header">
                <span className="package-id">Package #{pkg.id}</span>
                <span className={`package-status ${pkg.delivery?.status?.toLowerCase()}`}>
                  {pkg.delivery?.status}
                </span>
              </div>
              
              <div className="package-content">
                <div className="info-row">
                  <strong>From:</strong> 
                  <span>{pkg.sender?.name}</span>
                </div>
                <div className="info-row">
                  <strong>To:</strong> 
                  <span>{pkg.receiver?.name}</span>
                </div>
                <div className="info-row">
                  <strong>Address:</strong> 
                  <span>{pkg.deliveryAddress}</span>
                </div>
                <div className="info-row">
                  <strong>Weight:</strong> 
                  <span>{pkg.weight} kg</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DriverPackagesInfo;