import { useState, useEffect } from 'react';

import DashboardHeader from '../components/DashboardHeader';
import DeliveryKPICard from '../components/DeliveryKPICard';
import PerformanceChart from '../components/PerformanceChart';
import OnTimeBarChart from '../components/OnTimeBarChart';
import DelayHeatmapTable from '../components/DelayHeatmapTable';
import IssueLogTable from '../components/IssueLogTable';

import "./css/DeliveryKPICardSection.css";

import { Truck, Clock, AlertTriangle, Package } from 'lucide-react';

const getDateRangeFromPreset = (preset) => {
  const today = new Date();
  const format = (d) => d.toISOString().split('T')[0];

  switch (preset) {
    case 'today':
      return { start: format(today), end: format(today) };
    case 'yesterday':
      const yest = new Date(today);
      yest.setDate(today.getDate() - 1);
      return { start: format(yest), end: format(yest) };
    case 'last7Days':
      const last7 = new Date(today);
      last7.setDate(today.getDate() - 6);
      return { start: format(last7), end: format(today) };
    case 'last30Days':
      const last30 = new Date(today);
      last30.setDate(today.getDate() - 29);
      return { start: format(last30), end: format(today) };
    default:
      return preset;
  }
};

export default function AdminDashboardPage() {
  const [selectedRange, setSelectedRange] = useState('today');
  const [dateRange, setDateRange] = useState(getDateRangeFromPreset('today'));
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const actualRange = getDateRangeFromPreset(selectedRange);
    setDateRange(actualRange);
    setLoading(true);
    setTimeout(() => setLoading(false), 1000);
  }, [selectedRange]);

  const handleRefresh = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 1000);
  };

  const handleExport = () => {
    alert('Exporting dashboard data...');
  };

  const avgDeliveryTime = 225;
  const onTimeRate = 92;
  const totalDeliveries = 348;
  const failedDeliveries = 18;
  const failedRate = ((failedDeliveries / totalDeliveries) * 100).toFixed(1);

  const performanceData = [
    { time: '2025-05-26T09:00:00', avg: 3.1, max: 4.2 },
    { time: '2025-05-26T10:00:00', avg: 3.2, max: 4.3 },
    { time: '2025-05-26T11:00:00', avg: 3.0, max: 4.1 },
    { time: '2025-05-26T12:00:00', avg: 3.3, max: 4.5 },
    { time: '2025-05-26T13:00:00', avg: 3.5, max: 4.6 },
    { time: '2025-05-26T15:00:00', avg: 3.4, max: 4.4 },
    { time: '2025-05-26T17:00:00', avg: 3.1, max: 4.2 },
    { time: '2025-05-25T09:00:00', avg: 3.0, max: 4.0 },
    { time: '2025-05-25T10:00:00', avg: 3.2, max: 4.3 },
    { time: '2025-05-25T11:00:00', avg: 3.3, max: 4.5 },
    { time: '2025-05-25T13:00:00', avg: 3.4, max: 4.6 },
    { time: '2025-05-25T15:00:00', avg: 3.1, max: 4.2 },
    { time: '2025-05-24T00:00:00', avg: 3.2, max: 4.3 },
    { time: '2025-05-23T00:00:00', avg: 3.0, max: 4.0 },
    { time: '2025-05-22T00:00:00', avg: 2.9, max: 3.9 },
    { time: '2025-05-21T00:00:00', avg: 3.1, max: 4.1 },
    { time: '2025-05-20T00:00:00', avg: 3.3, max: 4.2 },
    { time: '2025-05-19T00:00:00', avg: 3.0, max: 4.0 },
    { time: '2025-05-18T00:00:00', avg: 2.8, max: 3.8 }
  ];

  const labData = [
    { location: 'Location A', onTime: 85, delayed: 5, total: 90 },
    { location: 'Location B', onTime: 70, delayed: 18, total: 88 },
    { location: 'Location C', onTime: 88, delayed: 2, total: 90 },
    { location: 'Location D', onTime: 92, delayed: 1, total: 93 }
  ];

  const delayData = [
    { date: '2025-05-18', timeSlot: '14:00–15:00', location: 'Location B', deliveryPerson: 'Alice', delayDuration: 12 },
    { date: '2025-05-17', timeSlot: '10:00–11:00', location: 'Location C', deliveryPerson: 'Bob', delayDuration: 9 },
    { date: '2025-05-17', timeSlot: '16:00–17:00', location: 'Location A', deliveryPerson: 'Eve', delayDuration: 8 },
    { date: '2025-05-16', timeSlot: '09:00–10:00', location: 'Location D', deliveryPerson: 'John', delayDuration: 7 },
    { date: '2025-05-15', timeSlot: '13:00–14:00', location: 'Location B', deliveryPerson: 'Alice', delayDuration: 6 },
    { date: '2025-05-14', timeSlot: '11:00–12:00', location: 'Location C', deliveryPerson: 'Bob', delayDuration: 5 }
  ];

  const issueData = [
    {
      timestamp: '2025-05-20 14:22',
      location: 'Location B',
      issueType: 'Access Delay',
      notes: 'Location door was locked, causing 5 min delay.',
      resolved: false
    },
    {
      timestamp: '2025-05-19 11:15',
      location: 'Location A',
      issueType: 'Misplaced Package',
      notes: 'Delivered to wrong shelf. Corrected later.',
      resolved: true
    }
  ];

  return (
    <div>
      <DashboardHeader
        selectedRange={selectedRange}
        onRangeChange={setSelectedRange}
        onRefresh={handleRefresh}
        onExport={handleExport}
      />

      <div className="kpi-section">
        <DeliveryKPICard
          icon={Clock}
          label="Avg. Delivery Time"
          value={loading ? 0 : avgDeliveryTime}
          formattedValue={loading ? "..." : `${Math.floor(avgDeliveryTime / 60)}m ${avgDeliveryTime % 60}s`}
          trend="down"
          changePercent={5.2}
          color="green"
          loading={loading}
          dateRange={dateRange}
        />
        <DeliveryKPICard
          icon={Package}
          label="On-Time Delivery Rate"
          value={loading ? 0 : onTimeRate}
          formattedValue={loading ? "..." : `${onTimeRate}%`}
          trend="up"
          changePercent={1.3}
          color="green"
          loading={loading}
          dateRange={dateRange}
        />
        <DeliveryKPICard
          icon={Truck}
          label="Total Deliveries"
          value={loading ? 0 : totalDeliveries}
          formattedValue={loading ? "..." : `${totalDeliveries}`}
          trend="up"
          changePercent={2.7}
          color="green"
          loading={loading}
          dateRange={dateRange}
        />
        <DeliveryKPICard
          icon={AlertTriangle}
          label="Failed/Delayed Deliveries"
          value={loading ? 0 : failedDeliveries}
          formattedValue={loading ? "..." : `${failedDeliveries} (${failedRate}%)`}
          trend="down"
          changePercent={-3.4}
          color="red"
          loading={loading}
          dateRange={dateRange}
        />
      </div>

      <PerformanceChart data={performanceData} loading={loading} dateRange={dateRange} />
      <OnTimeBarChart data={labData} loading={loading} dateRange={dateRange} />
      <DelayHeatmapTable data={delayData} loading={loading} dateRange={dateRange} />
      <IssueLogTable data={issueData} loading={loading} dateRange={dateRange} onAddNew={() => alert("Add new issue")} />
    </div>
  );
}
