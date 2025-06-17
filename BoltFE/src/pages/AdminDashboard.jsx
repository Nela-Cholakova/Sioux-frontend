import React, { useState, useEffect } from 'react';
import Header from '../components/DashboardHeader';
import DeliverySummary from '../components/DeliverySummary';
import DateRangeFilter from '../components/DateRangeFilter';
import { statisticsAPI } from '../api/statisticsAPI';
import './css/AdminDashboard.css';

const Dashboard = () => {
  // State management for delivery statistics
  const [totalDeliveries, setTotalDeliveries] = useState(0);
  const [filteredDeliveries, setFilteredDeliveries] = useState([]);
  const [filteredCount, setFilteredCount] = useState(0);
  const [range, setRange] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTotalDeliveries = async () => {
      try {
        setLoading(true);
        const response = await statisticsAPI.getTotalDeliveries();
        if (response.success) {
          setTotalDeliveries(response.totalDeliveries);
        }
      } catch (error) {
        console.error('Failed to fetch total deliveries:', error);
        setError('Failed to load total deliveries data');
      } finally {
        setLoading(false);
      }
    };

    fetchTotalDeliveries();
  }, []);

  useEffect(() => {
    if (!range) return;

    const fetchFilteredDeliveries = async () => {
      try {
        setLoading(true);
        setError(null);
        const { startDate, endDate } = range;

        const response = await statisticsAPI.getDeliveriesByDateRange(startDate, endDate);
        
        if (response.success) {
          setFilteredDeliveries(response.deliveries || []);
          setFilteredCount(response.count || 0);
        }
      } catch (error) {
        console.error('Failed to fetch filtered deliveries:', error);
        setError('Failed to load filtered deliveries data');
        setFilteredDeliveries([]);
        setFilteredCount(0);
      } finally {
        setLoading(false);
      }
    };

    fetchFilteredDeliveries();
  }, [range]);

  const handleRangeSelect = (selectedRange) => {
    setRange(selectedRange);
  };

  return (
    <div className="dashboard">
      <Header />
      
      {error && (
        <div className="error-message" style={{ 
          color: 'red', 
          padding: '10px', 
          margin: '10px 0', 
          backgroundColor: '#fee', 
          border: '1px solid #fcc',
          borderRadius: '4px'
        }}>
          {error}
        </div>
      )}
      
      {/* Date range filter component */}
      <DateRangeFilter onRangeSelect={handleRangeSelect} />
      
      {/* Summary component showing total and filtered counts */}
      <DeliverySummary 
        total={totalDeliveries} 
        filtered={filteredCount}
        loading={loading}
      />
      
     
    </div>
  );
};

export default Dashboard;