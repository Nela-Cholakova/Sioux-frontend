import PropTypes from "prop-types";
import { useState, useMemo } from "react";
import "./css/DelayHeatmapTable.css";

export default function DelayHeatmapTable({ data, pageSize = 5, loading = false, dateRange }) {
  const [page, setPage] = useState(0);
  const [sortField, setSortField] = useState("date");
  const [sortAsc, setSortAsc] = useState(true);

  const handleSort = (field) => {
    if (sortField === field) {
      setSortAsc(!sortAsc);
    } else {
      setSortField(field);
      setSortAsc(true);
    }
    setPage(0);
  };

  const filteredData = useMemo(() => {
    if (!dateRange) return data;
    const start = new Date(dateRange.start);
    const end = new Date(dateRange.end);
    end.setHours(23, 59, 59, 999);
    return data.filter(row => {
      const rowDate = new Date(row.date);
      return rowDate >= start && rowDate <= end;
    });
  }, [data, dateRange]);

  const sortedData = [...filteredData].sort((a, b) => {
    const aVal = a[sortField];
    const bVal = b[sortField];
    if (aVal < bVal) return sortAsc ? -1 : 1;
    if (aVal > bVal) return sortAsc ? 1 : -1;
    return 0;
  });

  const totalPages = Math.ceil(sortedData.length / pageSize);
  const currentPageData = sortedData.slice(page * pageSize, (page + 1) * pageSize);

  const sortIcon = (field) => {
    if (field !== sortField) return "";
    return sortAsc ? " ▲" : " ▼";
  };

  return (
    <div style={{ padding: '1rem', maxWidth: '100vw', boxSizing: 'border-box' }}>
      <div className="delay-heatmap" title={dateRange ? `From ${dateRange.start} to ${dateRange.end}` : undefined}>
        <h2 className="delay-heatmap-title">Frequent Delay Patterns</h2>
        {loading ? (
          <div className="delay-heatmap-skeleton">Loading...</div>
        ) : (
          <>
            <table className="delay-table">
              <thead>
                <tr>
                  <th>
                    <button onClick={() => handleSort("date")} className="sortable-header">
                      Date{sortIcon("date")}
                    </button>
                  </th>
                  <th>Time Slot</th>
                  <th>Location</th>
                  <th>Delivery Person</th>
                  <th>
                    <button onClick={() => handleSort("delayDuration")} className="sortable-header">
                      Delay Duration{sortIcon("delayDuration")}
                    </button>
                  </th>
                </tr>
              </thead>
              <tbody>
                {currentPageData.map((row, idx) => (
                  <tr key={idx}>
                    <td>{row.date}</td>
                    <td>{row.timeSlot}</td>
                    <td>{row.location}</td>
                    <td>{row.deliveryPerson}</td>
                    <td>{row.delayDuration} min</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="pagination-controls">
              <button
                onClick={() => setPage((p) => Math.max(0, p - 1))}
                disabled={page === 0}
                className="pagination-button"
              >
                ← Previous
              </button>
              <span className="pagination-info">
                Page {page + 1} of {totalPages}
              </span>
              <button
                onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
                disabled={page >= totalPages - 1}
                className="pagination-button"
              >
                Next →
              </button>
            </div>
          </>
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

DelayHeatmapTable.propTypes = {
  data: PropTypes.arrayOf(
    PropTypes.shape({
      date: PropTypes.string.isRequired,
      timeSlot: PropTypes.string.isRequired,
      location: PropTypes.string.isRequired,
      deliveryPerson: PropTypes.string.isRequired,
      delayDuration: PropTypes.number.isRequired,
    })
  ).isRequired,
  pageSize: PropTypes.number,
  loading: PropTypes.bool,
  dateRange: PropTypes.shape({
    start: PropTypes.string,
    end: PropTypes.string,
  }),
};
