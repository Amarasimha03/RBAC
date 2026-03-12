import axios from "../utils/axiosConfig";
import { useEffect, useState } from "react";
import DataTable from "../components/DataTable";
import RequestTable from "../components/RequestTable";
import AddRecordModal from "../components/AddRecordModal";

function AdminDashboard() {
  const [data, setData] = useState([]);
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);

  const fetchAll = async () => {
    setLoading(true);
    try {
      const [dataRes, reqRes] = await Promise.all([
        axios.get("/admin/data"),
        axios.get("/admin/requests")
      ]);
      setData(dataRes.data);
      setRequests(reqRes.data);
    } catch (error) {
      console.error("Error fetching admin data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAll();
  }, []);

  const handleAdd = async (recordData) => {
    try {
      await axios.post("/admin/add", recordData);
      setShowAddModal(false);
      fetchAll();
    } catch (error) {
      console.error("Add Error:", error);
    }
  };

  const handleEdit = async (id, newName, newValue, newUsername, newSource) => {
    try {
      await axios.put(`/admin/update/${id}`, { 
        name: newName, 
        value: newValue,
        username: newUsername,
        source: newSource
      });
      fetchAll();
    } catch (error) {
      console.error("Update Error:", error);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this record?")) return;
    try {
      await axios.delete(`/admin/delete/${id}`); // Assuming delete endpoint exists
      fetchAll();
    } catch (error) {
      console.error("Delete Error:", error);
    }
  };

  const handleApprove = async (requestId) => {
    try {
      await axios.post(`/admin/approve/${requestId}`);
      fetchAll();
    } catch (error) {
      console.error("Approve Error:", error);
    }
  };

  const handleReject = async (requestId) => {
    try {
      await axios.post(`/admin/reject/${requestId}`); // Assuming reject endpoint exists
      fetchAll();
    } catch (error) {
      console.error("Reject Error:", error);
    }
  };

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1 className="dashboard-title">
          <span className="dashboard-title-icon">⚙️</span>
          Admin Control Center
        </h1>
        <p className="dashboard-subtitle">Control system data and manage user change requests.</p>
      </div>

      {/* Main Data Section */}
      <div className="section-card">
        <div className="section-card-header">
          <h3 className="section-title">System Data</h3>
          <div className="section-actions">
            <span className="section-count">{data.length} Records</span>
            <button className="btn btn-primary btn-sm" onClick={() => setShowAddModal(true)} style={{ marginLeft: '1rem' }}>
              ➕ Add Record
            </button>
          </div>
        </div>
        
        {loading ? (
          <div className="loading-row"><div className="loading-skeleton"></div></div>
        ) : (
          <div className="styled-table-container">
            <DataTable 
              data={data} 
              role="ADMIN" 
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          </div>
        )}
      </div>

      {/* Requests Section */}
      <div className="section-card">
        <div className="section-card-header">
          <h3 className="section-title">Pending Requests</h3>
          <span className="section-count">{requests.filter(r => r.status === "PENDING").length} New</span>
        </div>

        {loading ? (
          <div className="loading-row"><div className="loading-skeleton"></div></div>
        ) : (
          <div className="styled-table-container">
            <RequestTable 
              requests={requests}
              approve={handleApprove}
              reject={handleReject}
            />
          </div>
        )}
      </div>

      {showAddModal && (
        <AddRecordModal 
          onClose={() => setShowAddModal(false)}
          onSubmit={handleAdd}
        />
      )}
    </div>
  );
}

export default AdminDashboard;