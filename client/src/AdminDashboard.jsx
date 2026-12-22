
import { useEffect, useState } from "react";
import "./AdminDashboard.css";

// Backend URL for local development and Render deployment
const API_URL = `${import.meta.env.VITE_API_URL || "http://localhost:5000"}/api`;

function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("resources");
  const [resources, setResources] = useState([]);
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const token = localStorage.getItem("token");

  const getHeaders = () => ({
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  });

  const loadData = async () => {
    try {
      setLoading(true);
      setError("");

      const [resourceResponse, reportResponse] = await Promise.all([
        fetch(`${API_URL}/resources`, {
          headers: getHeaders(),
        }),
        fetch(`${API_URL}/reports/all`, {
          headers: getHeaders(),
        }),
      ]);

      const resourceData = await resourceResponse.json();
      const reportData = await reportResponse.json();

      if (!resourceResponse.ok) {
        throw new Error(resourceData.message || "Unable to load resources");
      }

      if (!reportResponse.ok) {
        throw new Error(reportData.message || "Unable to load reports");
      }

      setResources(
        Array.isArray(resourceData)
          ? resourceData
          : resourceData.resources || []
      );

      setReports(
        Array.isArray(reportData)
          ? reportData
          : reportData.reports || []
      );
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // Add a new resource
  const addResource = async (resourceData) => {
    try {
      const response = await fetch(`${API_URL}/resources`, {
        method: "POST",
        headers: getHeaders(),
        body: JSON.stringify(resourceData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to add resource");
      }

      alert("Resource added successfully!");
      await loadData();
      return true;
    } catch (err) {
      alert(err.message);
      return false;
    }
  };

  // Delete a resource
  const deleteResource = async (id) => {
    if (!window.confirm("Are you sure you want to delete this resource?")) {
      return;
    }

    try {
      const response = await fetch(`${API_URL}/resources/${id}`, {
        method: "DELETE",
        headers: getHeaders(),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to delete resource");
      }

      alert("Resource deleted successfully!");
      await loadData();
    } catch (err) {
      alert(err.message);
    }
  };

  // Update report status
  const updateReport = async (id, status) => {
    try {
      const response = await fetch(`${API_URL}/reports/${id}/status`, {
        method: "PUT",
        headers: getHeaders(),
        body: JSON.stringify({ status }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to update report");
      }

      alert("Report status updated!");
      await loadData();
    } catch (err) {
      alert(err.message);
    }
  };

  // Delete a report
  const deleteReport = async (id) => {
    if (!window.confirm("Are you sure you want to delete this report?")) {
      return;
    }

    try {
      const response = await fetch(`${API_URL}/reports/${id}`, {
        method: "DELETE",
        headers: getHeaders(),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to delete report");
      }

      alert("Report deleted successfully!");
      await loadData();
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="admin-dashboard">
      <div className="admin-header">
        <div>
          <h1>Admin Dashboard</h1>
          <p>Manage resources and user reports</p>
        </div>

        <button onClick={loadData} className="refresh-btn">
          Refresh Data
        </button>
      </div>

      {error && <p className="error-message">{error}</p>}

      <div className="admin-stats">
        <div className="admin-stat-card">
          <h3>Total Resources</h3>
          <h2>{resources.length}</h2>
        </div>

        <div className="admin-stat-card">
          <h3>Total Reports</h3>
          <h2>{reports.length}</h2>
        </div>

        <div className="admin-stat-card">
          <h3>Pending Reports</h3>
          <h2>
            {reports.filter((report) => report.status === "Pending").length}
          </h2>
        </div>

        <div className="admin-stat-card">
          <h3>Resolved Reports</h3>
          <h2>
            {reports.filter((report) => report.status === "Resolved").length}
          </h2>
        </div>
      </div>

      <div className="admin-tabs">
        <button
          className={activeTab === "resources" ? "active" : ""}
          onClick={() => setActiveTab("resources")}
        >
          Manage Resources
        </button>

        <button
          className={activeTab === "reports" ? "active" : ""}
          onClick={() => setActiveTab("reports")}
        >
          Manage Reports
        </button>
      </div>

      {loading && <p className="loading-message">Loading data...</p>}

      {!loading && activeTab === "resources" && (
        <section className="admin-section">
          <h2>Resources Management</h2>

          {resources.length === 0 ? (
            <p>No resources found.</p>
          ) : (
            <div className="admin-list">
              {resources.map((resource) => (
                <div className="admin-item" key={resource._id}>
                  <div>
                    <h3>{resource.title || resource.name}</h3>
                    <p>{resource.description}</p>
                    <span>{resource.category}</span>
                  </div>

                  <button
                    className="delete-btn"
                    onClick={() => deleteResource(resource._id)}
                  >
                    Delete
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {!loading && activeTab === "reports" && (
        <section className="admin-section">
          <h2>User Reports</h2>

          {reports.length === 0 ? (
            <p>No reports submitted yet.</p>
          ) : (
            <div className="admin-list">
              {reports.map((report) => (
                <div className="admin-item" key={report._id}>
                  <div className="report-details">
                    <h3>{report.title}</h3>
                    <p>{report.description}</p>
                    <p>
                      <strong>Category:</strong> {report.category}
                    </p>
                    <p>
                      <strong>User:</strong>{" "}
                      {report.user?.name || "Anonymous User"}
                    </p>
                    <p>
                      <strong>Email:</strong>{" "}
                      {report.user?.email || "Not available"}
                    </p>
                    <p>
                      <strong>Status:</strong> {report.status}
                    </p>
                  </div>

                  <div className="report-actions">
                    <select
                      value={report.status}
                      onChange={(e) =>
                        updateReport(report._id, e.target.value)
                      }
                    >
                      <option value="Pending">Pending</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Resolved">Resolved</option>
                    </select>

                    <button
                      className="delete-btn"
                      onClick={() => deleteReport(report._id)}
                    >
                      Delete Report
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      )}
    </div>
  );
}

export default AdminDashboard;


