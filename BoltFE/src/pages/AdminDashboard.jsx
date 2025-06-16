import React, { useState, useEffect } from 'react';
import Header from '../components/DashboardHeader';
import DeliverySummary from '../components/DeliverySummary';
import DateRangeFilter from '../components/DateRangeFilter';
import './css/AdminDashboard.css';

const generateMockDeliveries = (num) => {
  const deliveries = [];
  for (let i = 0; i < num; i++) {
    const daysAgo = Math.floor(Math.random() * 120);
    const date = new Date();
    date.setDate(date.getDate() - daysAgo);
    deliveries.push({ id: i + 1, date: date.toISOString() });
  }
  return deliveries;
};

const Dashboard = () => {
  const [deliveries, setDeliveries] = useState([]);
  const [filteredCount, setFilteredCount] = useState(0);
  const [range, setRange] = useState(null);

  useEffect(() => {
    const data = generateMockDeliveries(100);
    setDeliveries(data);
  }, []);

  useEffect(() => {
    if (!range) return;

    const fetchCounts = async () => {
      const { startDate, endDate } = range;

      const response = await fetch(
        `/api/packages/count?startDate=${startDate.toISOString().split('T')[0]}&endDate=${endDate.toISOString().split('T')[0]}`
      );
      const data = await response.json();
      setDeliveries(new Array(data.total).fill({}));
      setFilteredCount(data.filtered);
    };

    fetchCounts();
  }, [range]);

  return (
    <div className="dashboard">
      <Header />
      <DateRangeFilter onRangeSelect={setRange} />
      <DeliverySummary total={deliveries.length} filtered={filteredCount} />
    </div>
  );
};

export default Dashboard;