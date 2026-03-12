import React from "react";

function ChangeRequestModal({ item, onClose, onSubmit }) {
  const [newName, setNewName] = React.useState(item?.name || "");
  const [newValue, setNewValue] = React.useState(item?.value || "");
  const [newSource, setNewSource] = React.useState(item?.source || "");
  const [submitting, setSubmitting] = React.useState(false);

  if (!item) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!newName.trim() || !newValue.trim()) return;

    setSubmitting(true);
    try {
      await onSubmit({
        recordId: item.id,
        newName: newName.trim(),
        newValue: newValue.trim(),
        newSource: newSource.trim(),
        requestedBy: 1,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3 className="modal-title">
            <span>📝</span> Request Change
          </h3>
          <button className="modal-close" onClick={onClose}>
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-body" style={{ maxHeight: "70vh", overflowY: "auto" }}>
            {/* Current values info */}
            <div className="form-group" style={{ background: "var(--bg-glass)", padding: "1rem", borderRadius: "12px", marginBottom: "1.5rem" }}>
              <p style={{ fontSize: "0.8rem", color: "var(--text-muted)", marginBottom: "0.5rem" }}>Current record details:</p>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.5rem", fontSize: "0.9rem" }}>
                <div>Name: <strong>{item.name}</strong></div>
                <div>Value: <strong>{item.value}</strong></div>
                <div>Source: <strong>{item.source || "N/A"}</strong></div>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">New Name</label>
              <input
                type="text"
                className="form-input"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
              />
            </div>


            <div className="form-group">
              <label className="form-label">New Source</label>
              <input
                type="text"
                className="form-input"
                value={newSource}
                onChange={(e) => setNewSource(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="form-label">New Value</label>
              <input
                type="text"
                className="form-input"
                value={newValue}
                onChange={(e) => setNewValue(e.target.value)}
              />
            </div>
          </div>

          <div className="modal-footer">
            <button
              type="button"
              className="btn btn-ghost"
              onClick={onClose}
              disabled={submitting}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={submitting || !newName.trim() || !newValue.trim()}
            >
              {submitting ? "Sending..." : "📨 Send Request"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ChangeRequestModal;
