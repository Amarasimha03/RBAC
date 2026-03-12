import React, { useState } from "react";

function DataTable({ data, role, onRequest, onEdit, onDelete }) {
  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState("");
  const [editValue, setEditValue] = useState("");
  const [editSource, setEditSource] = useState("");

  const startEdit = (item) => {
    setEditingId(item.id);
    setEditName(item.name);
    setEditValue(item.value);
    setEditSource(item.source || "");
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditName("");
    setEditValue("");
    setEditSource("");
  };

  const saveEdit = (id) => {
    if (onEdit) {
      onEdit(id, editName, editValue, editSource);
    }
    setEditingId(null);
  };

  if (!data || data.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-state-icon">📋</div>
        <div className="empty-state-text">No data available</div>
        <div className="empty-state-sub">Data will appear here once records are added</div>
      </div>
    );
  }

  return (
    <table className="styled-table">
      <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Source</th>
          <th>Value</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {data.map((item) => (
          <tr key={item.id}>
            <td>
              <span style={{ color: "var(--text-muted)", fontWeight: 500 }}>
                #{item.id}
              </span>
            </td>

            <td>
              {editingId === item.id ? (
                <input
                  type="text"
                  className="inline-edit-input"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  autoFocus
                />
              ) : (
                <span style={{ fontWeight: 500 }}>{item.name}</span>
              )}
            </td>

            <td>
              {editingId === item.id ? (
                <input
                  type="text"
                  className="inline-edit-input"
                  value={editSource}
                  onChange={(e) => setEditSource(e.target.value)}
                />
              ) : (
                item.source || "N/A"
              )}
            </td>

            <td>
              {editingId === item.id ? (
                <input
                  type="text"
                  className="inline-edit-input"
                  value={editValue}
                  onChange={(e) => setEditValue(e.target.value)}
                />
              ) : (
                item.value
              )}
            </td>

            <td>
              <div className="action-group">
                {role === "ADMIN" ? (
                  <>
                    {editingId === item.id ? (
                      <>
                        <button
                          className="btn btn-success btn-sm"
                          onClick={() => saveEdit(item.id)}
                        >
                          ✓ Save
                        </button>
                        <button
                          className="btn btn-ghost btn-sm"
                          onClick={cancelEdit}
                        >
                          ✕ Cancel
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          className="btn btn-primary btn-sm"
                          onClick={() => startEdit(item)}
                        >
                          ✏ Edit
                        </button>
                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() => onDelete && onDelete(item.id)}
                        >
                          🗑 Delete
                        </button>
                      </>
                    )}
                  </>
) : (
                  <button
                    className="btn btn-primary btn-sm"
                    onClick={() => onRequest && onRequest(item)}
                  >
                    📝 Request Change
                  </button>
                )}
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default DataTable;