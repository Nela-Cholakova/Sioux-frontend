import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
  CartesianGrid,
  LabelList,
} from "recharts";
import PropTypes from "prop-types";
import "./css/OnTimeBarChart.css";

export default function OnTimeBarChart({ data, loading, dateRange }) {
  const hasData = data && data.length > 0;

  return (
    <div style={{ padding: '1rem', maxWidth: '100vw', boxSizing: 'border-box' }}>
      <div
        className="ontime-barchart"
        title={
          dateRange
            ? `From ${dateRange.start} to ${dateRange.end}`
            : undefined
        }
      >
        <h2 className="ontime-barchart-title">On-Time Delivery Rate by Location</h2>

        {loading || !hasData ? (
          <div className="ontime-barchart-skeleton">Loading...</div>
        ) : (
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={data} margin={{ top: 40, right: 20, left: 0, bottom: 20 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="location" />
              <YAxis tickFormatter={(value) => `${value}%`} />
              <Tooltip
                content={({ active, payload, label }) => {
                  if (!active || !payload || !payload.length) return null;
                  const dataMap = Object.fromEntries(payload.map(({ name, value }) => [name, value]));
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
                      <div style={{ fontWeight: 600, marginBottom: '0.25rem' }}>{label}</div>
                      <div style={{ color: '#059669' }}>On-Time: {dataMap['On-Time']}%</div>
                      <div style={{ color: '#DC2626' }}>Delayed: {dataMap['Delayed']}%</div>
                    </div>
                  );
                }}
              />
              <Legend />
              <Bar dataKey="onTime" stackId="a" fill="#059669" name="On-Time" />
              <Bar dataKey="delayed" stackId="a" fill="#DC2626" name="Delayed">
                <LabelList
                  dataKey="total"
                  content={({ x, y, width, value }) =>
                    value != null && (
                      <text
                        x={x + width / 2}
                        y={y - 10}
                        textAnchor="middle"
                        fill="#4B5563"
                        fontSize="14"
                        fontWeight="500"
                      >
                        Total: {value}
                      </text>
                    )
                  }
                />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        )}
        <div className="chart-footer">
          <span className="last-updated">
            Last updated: {new Date().toLocaleDateString()} at {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </span>
        </div>
      </div>
    </div>
  );
}

OnTimeBarChart.propTypes = {
  data: PropTypes.arrayOf(
    PropTypes.shape({
      location: PropTypes.string.isRequired,
      onTime: PropTypes.number.isRequired,
      delayed: PropTypes.number.isRequired,
      total: PropTypes.number,
    })
  ).isRequired,
  loading: PropTypes.bool,
  dateRange: PropTypes.shape({
    start: PropTypes.string,
    end: PropTypes.string,
  }),
};
