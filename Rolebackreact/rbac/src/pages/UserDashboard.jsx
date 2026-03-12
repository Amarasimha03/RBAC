import axios from "../utils/axiosConfig";
import { useEffect, useState } from "react";
import DataTable from "../components/DataTable";
import ChangeRequestModal from "../components/ChangeRequestModal";

function UserDashboard() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedItem, setSelectedItem] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await axios.get("/user/data");
      setData(res.data);
    } catch (error) {
      console.error("Error fetching user data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleRequestClick = (item) => {
    setSelectedItem(item);
    setShowModal(true);
  };

  const handleRequestSubmit = async (requestData) => {
    try {
      await axios.post("/user/request-update", requestData);
      setShowModal(false);
      setSelectedItem(null);
    } catch (error) {
      console.error("Request Error:", error);
    }
  };

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1 className="dashboard-title">
          <span className="dashboard-title-icon">👋</span>
          User Dashboard
        </h1>
        <p className="dashboard-subtitle">Welcome back! View data and request changes below.</p>
      </div>

      <div className="section-card">
        <div className="section-card-header">
          <h3 className="section-title">Record Management</h3>
          <span className="section-count">{data.length} Total</span>
        </div>

        {loading ? (
          <div className="loading-row">
            <div className="loading-skeleton"></div>
          </div>
        ) : (
          <div className="styled-table-container">
            <DataTable
              data={data}
              role="USER"
              onRequest={handleRequestClick}
            />
          </div>
        )}
      </div>

      {showModal && (
        <ChangeRequestModal
          item={selectedItem}
          onClose={() => {
            setShowModal(false);
            setSelectedItem(null);
          }}
          onSubmit={handleRequestSubmit}
        />
      )}
    </div>
  );
}

export default UserDashboard;