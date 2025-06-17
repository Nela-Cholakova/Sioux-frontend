import PropTypes from "prop-types";
import "./css/IssueLogTable.css";

export default function IssueLogTable({ data, onAddNew, loading = false, dateRange }) {
  return (
    <div style={{ padding: '1rem', maxWidth: '100vw', boxSizing: 'border-box' }}>
      <div className="issue-log-table" title={dateRange ? `From ${dateRange.start} to ${dateRange.end}` : undefined}>
        <div className="issue-log-header">
          <h2 className="issue-log-title">Reported Delivery Issues</h2>
          <button onClick={onAddNew} className="issue-log-add-button">
            + Add New Issue
          </button>
        </div>

        {loading ? (
          <div className="issue-log-skeleton">Loading...</div>
        ) : (
          <table className="issue-log-table-content">
            <thead>
              <tr>
                <th>Timestamp</th>
                <th>Location</th>
                <th>Issue Type</th>
                <th>Notes</th>
                <th>Resolved</th>
              </tr>
            </thead>
            <tbody>
              {data.map((issue, idx) => (
                <tr key={idx}>
                  <td>{issue.timestamp}</td>
                  <td>{issue.location}</td>
                  <td>{issue.issueType}</td>
                  <td className="issue-notes">{issue.notes}</td>
                  <td>
                    <span className={`issue-status ${issue.resolved ? "resolved" : "unresolved"}`}>
                      {issue.resolved ? "Yes" : "No"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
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

IssueLogTable.propTypes = {
  data: PropTypes.arrayOf(
    PropTypes.shape({
      timestamp: PropTypes.string.isRequired,
      location: PropTypes.string.isRequired,
      issueType: PropTypes.string.isRequired,
      notes: PropTypes.string.isRequired,
      resolved: PropTypes.bool.isRequired,
    })
  ).isRequired,
  onAddNew: PropTypes.func.isRequired,
  loading: PropTypes.bool,
  dateRange: PropTypes.shape({
    start: PropTypes.string,
    end: PropTypes.string,
  }),
};
