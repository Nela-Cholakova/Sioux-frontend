import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
  CartesianGrid,
} from "recharts";
import { useState, useMemo } from "react";
import PropTypes from "prop-types";
import {
  parseISO,
  format,
  startOfHour,
  endOfHour,
  startOfDay,
  endOfDay,
  addHours,
  addDays,
  isBefore,
  formatISO,
} from "date-fns";
import "./css/PerformanceChart.css";

function generateTimeBuckets(start, end, interval = "hour") {
  const buckets = [];
  let current = interval === "hour" ? startOfHour(start) : startOfDay(start);
  const limit = interval === "hour" ? endOfHour(end) : endOfDay(end);

  while (isBefore(current, limit) || current.getTime() === limit.getTime()) {
    buckets.push(formatISO(current));
    current = interval === "hour" ? addHours(current, 1) : addDays(current, 1);
  }

  return buckets;
}

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload || payload.length === 0) return null;

  const formattedLabel = format(parseISO(label), "PPpp");

  return (
    <div
      style={{
        backgroundColor: 'white',
        border: '1px solid #e5e7eb',
        padding: '0.75rem',
        borderRadius: '0.25rem',
        fontSize: '0.875rem',
        lineHeight: 1.4,
        color: '#111827',
      }}
    >
      <div style={{ marginBottom: '0.5rem', fontWeight: 500 }}>{formattedLabel}</div>
      {payload.map((entry) => (
        <div key={entry.name} style={{ color: entry.color }}>
          {entry.name} : {entry.value}
        </div>
      ))}
    </div>
  );
};

export default function PerformanceChart({ data, dateRange, loading }) {
  const [showAvg, setShowAvg] = useState(true);
  const [showMax, setShowMax] = useState(true);
  const [showStdDev, setShowStdDev] = useState(false);

  const toggleAll = () => {
    const allActive = showAvg && showMax && showStdDev;
    setShowAvg(!allActive);
    setShowMax(!allActive);
    setShowStdDev(!allActive);
  };

  const filledData = useMemo(() => {
    const start = new Date(dateRange.start);
    const end = new Date(dateRange.end);
    end.setHours(23, 59, 59, 999);

    const diffDays = (end - start) / (1000 * 60 * 60 * 24);
    const interval = diffDays <= 1 ? "hour" : "day";
    const timeBuckets = generateTimeBuckets(start, end, interval);

    const dataMap = Object.fromEntries(
      data.map(d => [new Date(d.time).toISOString().slice(0, 16), d])
    );

    return timeBuckets.map(time => {
      const key = new Date(time).toISOString().slice(0, 16);
      return {
        time,
        avg: dataMap[key]?.avg ?? 0,
        max: dataMap[key]?.max ?? 0,
        stdDev: dataMap[key]?.stdDev ?? 0,
      };
    });
  }, [data, dateRange]);

  const dynamicMax = Math.max(...filledData.flatMap(d => [d.avg, d.max, d.stdDev || 0])) + 1;

  const getTickFormatter = () => {
    const start = new Date(dateRange.start);
    const end = new Date(dateRange.end);
    const diff = (end - start) / (1000 * 60 * 60 * 24);

    return (tick) => {
      const dt = parseISO(tick);
      if (diff < 1.5) return format(dt, "HH:mm");
      if (diff <= 7) return format(dt, "EEE");
      return format(dt, "MMM d");
    };
  };

  return (
    <div className="performance-chart-wrapper">
      <div className="performance-chart">
        <div className="chart-header">
          <h2 className="chart-title">Delivery Times Over Time</h2>
          <div className="chart-controls">
            <label>
              <input type="checkbox" checked={showAvg} onChange={() => setShowAvg(!showAvg)} /> Avg
            </label>
            <label>
              <input type="checkbox" checked={showMax} onChange={() => setShowMax(!showMax)} /> Max
            </label>
            <label>
              <input type="checkbox" checked={showStdDev} onChange={() => setShowStdDev(!showStdDev)} /> Std Dev
            </label>
            <button className="toggle-all" onClick={toggleAll}>Toggle All</button>
          </div>
        </div>

        {loading ? (
          <div className="performance-chart-skeleton">Loading...</div>
        ) : (
          <>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={filledData} margin={{ top: 20, right: 20, bottom: 5, left: 0 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="time" tickFormatter={getTickFormatter()} />
                <YAxis
                  domain={[0, Math.ceil(dynamicMax)]}
                  label={{ value: "Minutes", angle: -90, position: "insideLeft" }}
                />
                <Tooltip content={<CustomTooltip />} />
                <Legend wrapperStyle={{ paddingTop: 12 }} />
                {showAvg && <Line type="monotone" dataKey="avg" stroke="#10B981" strokeWidth={2} />}
                {showMax && <Line type="monotone" dataKey="max" stroke="#F59E0B" strokeWidth={2} />}
                {showStdDev && (
                  <Line type="monotone" dataKey="stdDev" stroke="#EF4444" strokeDasharray="5 5" strokeWidth={2} />
                )}
              </LineChart>
            </ResponsiveContainer>

            <div className="chart-footer">
              <span className="last-updated">
                Last updated: {new Date().toLocaleDateString()} at{" "}
                {new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
              </span>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

PerformanceChart.propTypes = {
  data: PropTypes.arrayOf(
    PropTypes.shape({
      time: PropTypes.string.isRequired,
      avg: PropTypes.number,
      max: PropTypes.number,
      stdDev: PropTypes.number,
    })
  ).isRequired,
  dateRange: PropTypes.shape({
    start: PropTypes.string.isRequired,
    end: PropTypes.string.isRequired,
  }).isRequired,
  loading: PropTypes.bool,
};
