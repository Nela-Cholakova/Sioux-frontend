import React, { useState, useEffect } from 'react';
import DropDownMenu from "../components/dropdownMenu";
import SearchBar from "../components/searchBar";
import DeliveryList from "../components/deliveryList";
import deliveryAPI from '../api/deliveryAPI';
import '../pages/css/adminPage.css'

function AdminPage() {
  const [deliveries, setDeliveries] = useState([]);
  const [filteredDeliveries, setFilteredDeliveries] = useState([]);
  const [selectedLab, setSelectedLab] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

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

  return (
    <div className="admin-page">
      <div className="search-controls">
        <DropDownMenu onLabSelect={handleLabSelect} />
        <SearchBar 
          placeholder="Input order serial number:" 
          onSearch={handleSearch}
        />
      </div>
      <h1>Deliveries:</h1>
      {loading ? (
        <div className="loading">Loading deliveries...</div>
      ) : error ? (
        <div className="error">{error}</div>
      ) : (
        <div className="delivery-list-container">
          {filteredDeliveries.length === 0 ? (
            <div className="no-deliveries">No deliveries found</div>
          ) : (
            <DeliveryList 
              deliveries={filteredDeliveries}
            />
          )}
        </div>
      )}
    </div>
  );
}

export default AdminPage;