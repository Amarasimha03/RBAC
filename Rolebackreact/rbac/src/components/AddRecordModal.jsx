import React from "react";

function AddRecordModal({ onClose, onSubmit }) {
  const [name, setName] = React.useState("");
  const [value, setValue] = React.useState("");
  const [source, setSource] = React.useState("");
  const [submitting, setSubmitting] = React.useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !value.trim()) return;

    setSubmitting(true);
    try {
      await onSubmit({
        name: name.trim(),
        value: value.trim(),
        source: source.trim(),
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
            <span>➕</span> Add New Record
          </h3>
          <button className="modal-close" onClick={onClose}>
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-body" style={{ maxHeight: "70vh", overflowY: "auto" }}>
            <div className="form-group">
              <label className="form-label">Name</label>
              <input
                type="text"
                className="form-input"
                placeholder="Enter record name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Value</label>
              <input
                type="text"
                className="form-input"
                placeholder="Enter record value"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                required
              />
            </div>


            <div className="form-group">
              <label className="form-label">Source</label>
              <input
                type="text"
                className="form-input"
                placeholder="Data source"
                value={source}
                onChange={(e) => setSource(e.target.value)}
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
              disabled={submitting || !name.trim() || !value.trim()}
            >
              {submitting ? "Adding..." : "➕ Add Record"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddRecordModal;
