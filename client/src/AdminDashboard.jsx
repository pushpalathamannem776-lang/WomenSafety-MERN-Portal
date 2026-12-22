
import { useEffect, useState } from "react";
import "./AdminDashboard.css";

const API_URL = `${import.meta.env.VITE_API_URL || "http://localhost:5000"}/api`;

const emptyForm = {
  title: "",
  category: "",
  description: "",
  fullDescription: "",
  eligibility: "",
  benefits: "",
  phone: "",
  link: "",
  icon: "🌸",
};

function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("resources");
  const [resources, setResources] = useState([]);
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState(emptyForm);
  const [saving, setSaving] = useState(false);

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

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const openAddForm = () => {
    setEditingId(null);
    setFormData(emptyForm);
    setShowForm(true);
  };

  const openEditForm = (resource) => {
    setEditingId(resource._id);

    setFormData({
      title: resource.title || "",
      category: resource.category || "",
      description: resource.description || "",
      fullDescription: resource.fullDescription || "",
      eligibility: resource.eligibility || "",
      benefits: Array.isArray(resource.benefits)
        ? resource.benefits.join("\n")
        : "",
      phone: resource.phone || "",
      link: resource.link || "",
      icon: resource.icon || "🌸",
    });

    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingId(null);
    setFormData(emptyForm);
  };

  const saveResource = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);

      const payload = {
        ...formData,
        benefits: formData.benefits
          .split("\n")
          .map((item) => item.trim())
          .filter(Boolean),
      };

      const isEditing = Boolean(editingId);

      const response = await fetch(
        isEditing
          ? `${API_URL}/resources/${editingId}`
          : `${API_URL}/resources`,
        {
          method: isEditing ? "PUT" : "POST",
          headers: getHeaders(),
          body: JSON.stringify(payload),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message ||
            (isEditing ? "Failed to update resource" : "Failed to add resource")
        );
      }

      alert(
        isEditing
          ? "Resource updated successfully!"
          : "Resource added successfully!"
      );

      closeForm();
      await loadData();
    } catch (err) {
      alert(err.message);
    } finally {
      setSaving(false);
    }
  };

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
          <div className="admin-header">
            <div>
              <h2>Resources Management</h2>
              <p>Add, edit and manage support resources.</p>
            </div>

            <button className="refresh-btn" onClick={openAddForm}>
              + Add Resource
            </button>
          </div>

          {showForm && (
            <form className="resource-form" onSubmit={saveResource}>
              <h2>{editingId ? "Edit Resource" : "Add New Resource"}</h2>

              <label>Resource Title *</label>
              <input
                name="title"
                value={formData.title}
                onChange={handleInputChange}
                placeholder="Example: Women Helpline"
                required
              />

              <label>Category *</label>
              <input
                name="category"
                value={formData.category}
                onChange={handleInputChange}
                placeholder="Example: Helplines"
                required
              />

              <label>Short Description *</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                placeholder="Enter a short description"
                required
              />

              <label>Full Description</label>
              <textarea
                name="fullDescription"
                value={formData.fullDescription}
                onChange={handleInputChange}
                placeholder="Enter detailed information"
              />

              <label>Eligibility</label>
              <textarea
                name="eligibility"
                value={formData.eligibility}
                onChange={handleInputChange}
                placeholder="Who can use this resource?"
              />

              <label>Benefits (Enter each benefit on a new line)</label>
              <textarea
                name="benefits"
                value={formData.benefits}
                onChange={handleInputChange}
                placeholder={"Free support\nLegal guidance\nEmergency assistance"}
              />

              <label>Phone Number</label>
              <input
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                placeholder="Enter phone number"
              />

              <label>Official Website Link</label>
              <input
                name="link"
                type="url"
                value={formData.link}
                onChange={handleInputChange}
                placeholder="https://example.com"
              />

              <label>Icon (Emoji)</label>
              <input
                name="icon"
                value={formData.icon}
                onChange={handleInputChange}
                placeholder="🌸"
              />

              <div className="resource-form-actions">
                <button type="submit" disabled={saving}>
                  {saving
                    ? "Saving..."
                    : editingId
                      ? "Update Resource"
                      : "Add Resource"}
                </button>

                <button type="button" onClick={closeForm}>
                  Cancel
                </button>
              </div>
            </form>
          )}

          {resources.length === 0 ? (
            <p>No resources found.</p>
          ) : (
            <div className="admin-list">
              {resources.map((resource) => (
                <div className="admin-item" key={resource._id}>
                  <div>
                    <h3>
                      {resource.icon || "🌸"} {resource.title}
                    </h3>
                    <p>{resource.description}</p>
                    <span>{resource.category}</span>
                  </div>

                  <div className="report-actions">
                    <button
                      className="refresh-btn"
                      onClick={() => openEditForm(resource)}
                    >
                      Edit
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() => deleteResource(resource._id)}
                    >
                      Delete
                    </button>
                  </div>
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
