import React, { useState, useEffect } from 'react';
import DropDownMenu from "../components/dropdownMenu";
import SearchBar from "../components/searchBar";
import DeliveryList from "../components/deliveryList";
import deliveryAPI from '../api/deliveryAPI';
import './css/adminPage.css';

function AdminPage() {
  const [deliveries, setDeliveries] = useState([]);
  const [filteredDeliveries, setFilteredDeliveries] = useState([]);
  const [selectedLab, setSelectedLab] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedDelivery, setSelectedDelivery] = useState(null);

  // Load deliveries on component mount
  useEffect(() => {
    const fetchDeliveries = async () => {
      try {
        setLoading(true);
        const data = await deliveryAPI.getAllDeliveries();
        const formattedData = data.map(delivery => ({
          ...delivery,
          status: deliveryAPI.mapStatus(delivery.status)
        }));
        setDeliveries(formattedData);
        setFilteredDeliveries(formattedData);
        setLoading(false);
      } catch (err) {
        console.error('Error fetching deliveries:', err);
        setError('Failed to load deliveries. Please try again.');
        setLoading(false);
      }
    };

    fetchDeliveries();
  }, []);

  // Handle search submission
  const handleSearch = async (searchTerm) => {
    if (!searchTerm.trim()) {
      setFilteredDeliveries(deliveries);
      return;
    }

    try {
      setLoading(true);
      const data = await deliveryAPI.searchDeliveries(searchTerm);
      const formattedData = data.map(delivery => ({
        ...delivery,
        status: deliveryAPI.mapStatus(delivery.status)
      }));
      
      // Apply lab filter to search results if needed
      let results = formattedData;
      if (selectedLab && selectedLab.id) {
        results = formattedData.filter(delivery => 
          delivery.lab && delivery.lab.id === selectedLab.id
        );
      }
      
      setFilteredDeliveries(results);
      setLoading(false);
    } catch (err) {
      console.error('Error searching deliveries:', err);
      setError('Search failed. Please try again.');
      setLoading(false);
    }
  };

  // Handle lab selection
  const handleLabSelect = (lab) => {
    setSelectedLab(lab);
    
    if (!lab || !lab.id) {
      // "All Labs" selected
      setFilteredDeliveries(deliveries);
    } else {
      // Filter deliveries by selected lab
      const filtered = deliveries.filter(delivery => {
        return delivery.lab && delivery.lab.id === lab.id;
      });
      
      setFilteredDeliveries(filtered);
    }
  };

  // Handle delivery click to show details
  const handleDeliveryClick = async (delivery) => {
    try {
      setLoading(true);
      const deliveryDetails = await deliveryAPI.getDeliveryById(delivery.id);
      console.log('Delivery details:', deliveryDetails);
      if (deliveryDetails.packages && deliveryDetails.packages.length > 0) {
        console.log('Package example:', deliveryDetails.packages[0]);
      }
      setSelectedDelivery(deliveryDetails);
      setLoading(false);
    } catch (err) {
      console.error('Error fetching delivery details:', err);
      setError('Failed to load delivery details. Please try again.');
      setLoading(false);
    }
  };

  // Close delivery details
  const closeDeliveryDetails = () => {
    setSelectedDelivery(null);
  };

  return (
    <div className="admin-page">
      <div className="search-controls">
        <DropDownMenu onLabSelect={handleLabSelect} />
        <SearchBar 
          placeholder="Input order serial number:" 
          onSearch={handleSearch}
        />
      </div>
      
      {loading ? (
        <div className="loading">Loading deliveries...</div>
      ) : error ? (
        <div className="error">{error}</div>
      ) : selectedDelivery ? (
        <div className="delivery-details-container">
          <button className="back-button" onClick={closeDeliveryDetails}>
            &larr; Back to deliveries
          </button>
          
          <h2>Order #{selectedDelivery.orderNumber}</h2>
          
          <div className="detail-row">
            <span className="detail-label">Status:</span>
            <span className={`delivery-status ${selectedDelivery.status?.toLowerCase().replace(' ', '-')}`}>
              {selectedDelivery.status}
            </span>
          </div>
          
          {selectedDelivery.lab && (
            <div className="detail-row">
              <span className="detail-label">Destination:</span>
              <span>{selectedDelivery.lab.name}</span>
            </div>
          )}
          
          {selectedDelivery.driver && (
            <div className="detail-row">
              <span className="detail-label">Driver:</span>
              <span>{selectedDelivery.driver.name}</span>
            </div>
          )}
          
          <div className="detail-section">
            <h3>Packages ({selectedDelivery.packages?.length || 0})</h3>
            
            {selectedDelivery.packages && selectedDelivery.packages.length > 0 ? (
              <ul className="packages-list">
                {selectedDelivery.packages.map((pkg, index) => (
                  <li key={index} className="package-item">
                    <div className="package-header">
                      <span className="package-weight">{pkg.weight} kg</span>
                      <span className={`package-status ${pkg.status?.toLowerCase().replace(' ', '-')}`}>
                        {pkg.status}
                      </span>
                    </div>
                    <div className="package-details">
                      <div className="detail-row">
                        <span className="detail-label">From:</span>
                        <span>{pkg.sender?.name || 'Unknown'}</span>
                      </div>
                      <div className="detail-row">
                        <span className="detail-label">To:</span>
                        <span>{pkg.receiver?.name || 'Unknown'}</span>
                      </div>
                      <div className="detail-row">
                        <span className="detail-label">Address:</span>
                        <span>{pkg.deliveryAddress || pkg.delivery_address || 'N/A'}</span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="no-packages">No packages found</div>
            )}
          </div>
        </div>
      ) : (
        <>
          <h1>Deliveries:</h1>
          <div className="delivery-list-container">
            {filteredDeliveries.length === 0 ? (
              <div className="no-deliveries">No deliveries found</div>
            ) : (
              <DeliveryList 
                deliveries={filteredDeliveries}
                onDeliveryClick={handleDeliveryClick}
              />
            )}
          </div>
        </>
      )}
    </div>
  );
}

export default AdminPage;