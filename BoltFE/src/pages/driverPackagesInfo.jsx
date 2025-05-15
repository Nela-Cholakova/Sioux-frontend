import { useState, useEffect } from 'react';
import packageService from '../service/packageService';
import './css/driverPackagesInfo.css';

const DriverPackagesInfo = ({ driverId }) => {
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!driverId) {
      setError('No driver ID provided');
      setLoading(false);
      return;
    }

    packageService.getAllPackages()
      .then(packages => {
        const driverPackages = packages
          .filter(pkg => pkg?.delivery?.driverId === driverId)
          .map(pkg => ({
            ...pkg,
            delivery: pkg.delivery || { status: 'UNKNOWN' }
          }));
        setPackages(driverPackages);
        setLoading(false);
      })
      .catch(error => {
        setError(error.message);
        setLoading(false);
      });
  }, [driverId]);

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
