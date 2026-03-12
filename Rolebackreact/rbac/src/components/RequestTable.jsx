import React from "react";

function RequestTable({ requests, approve, reject }) {
  if (!requests || requests.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-state-icon">📭</div>
        <div className="empty-state-text">No change requests</div>
        <div className="empty-state-sub">
          User change requests will appear here for review
        </div>
      </div>
    );
  }

  const getStatusBadge = (status) => {
    const s = status?.toUpperCase() || "PENDING";
    const icons = { PENDING: "⏳", APPROVED: "✅", REJECTED: "❌" };
    return (
      <span className={`status-badge ${s.toLowerCase()}`}>
        <span className={`status-dot ${s.toLowerCase()}`}></span>
        {icons[s] || ""} {s}
      </span>
    );
  };

  return (
    <table className="styled-table">
      <thead>
        <tr>
          <th>ID</th>
          <th>Record</th>
          <th>New Name</th>
          <th>New Source</th>
          <th>New Value</th>
          <th>Status</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {requests.map((req) => (
          <tr key={req.id}>
            <td>
              <span style={{ color: "var(--text-muted)", fontWeight: 500 }}>
                #{req.id}
              </span>
            </td>
            <td>
              <span style={{ fontWeight: 500 }}>Record #{req.recordId}</span>
            </td>
            <td>{req.newName}</td>
            <td>{req.newSource || "N/A"}</td>
            <td>{req.newValue}</td>
            <td>{getStatusBadge(req.status)}</td>
            <td>
              <div className="action-group">
                {req.status === "PENDING" ? (
                  <>
                    <button
                      className="btn btn-success btn-sm"
                      onClick={() => approve(req.id)}
                    >
                      ✓ Approve
                    </button>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => reject(req.id)}
                    >
                      ✕ Reject
                    </button>
                  </>
                ) : (
                  <span
                    style={{
                      fontSize: "0.8rem",
                      color: "var(--text-muted)",
                      fontStyle: "italic",
                    }}
                  >
                    Resolved
                  </span>
                )}
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default RequestTable;