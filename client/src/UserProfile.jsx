
import { useState, useEffect } from "react";
import "./UserProfile.css";

// Backend URL for local and Render deployment
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

// Read saved favourites safely
const getSavedFavourites = () => {
  try {
    const saved = JSON.parse(
      localStorage.getItem("sheSupportFavourites") || "[]"
    );

    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
};

const getResourceId = (item) => item?._id || item?.id;

function UserProfile() {
  const getSavedUser = () => {
    try {
      return JSON.parse(localStorage.getItem("user") || "{}");
    } catch {
      return {};
    }
  };

  const [name, setName] = useState(getSavedUser().name || "");
  const [email, setEmail] = useState(getSavedUser().email || "");

  const [editing, setEditing] = useState(false);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const [showPasswordForm, setShowPasswordForm] = useState(false);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const [favourites, setFavourites] = useState(getSavedFavourites);

  const token = localStorage.getItem("token");

  // Listen for favourite changes
  useEffect(() => {
    const syncFavourites = () => {
      setFavourites(getSavedFavourites());
    };

    window.addEventListener("sheSupportFavouritesUpdated", syncFavourites);
    window.addEventListener("storage", syncFavourites);

    return () => {
      window.removeEventListener(
        "sheSupportFavouritesUpdated",
        syncFavourites
      );
      window.removeEventListener("storage", syncFavourites);
    };
  }, []);

  // Remove favourite
  const removeFavourite = (id) => {
    const updatedFavourites = favourites.filter(
      (item) => getResourceId(item) !== id
    );

    localStorage.setItem(
      "sheSupportFavourites",
      JSON.stringify(updatedFavourites)
    );

    setFavourites(updatedFavourites);

    window.dispatchEvent(
      new Event("sheSupportFavouritesUpdated")
    );
  };

  // Update profile
  const handleSave = async (e) => {
    e.preventDefault();
    setMessage("");

    if (!token) {
      setMessage("Please login again.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(`${API_URL}/api/profile`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ name, email })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Profile update failed.");
      }

      localStorage.setItem("user", JSON.stringify(data.user));

      setName(data.user.name);
      setEmail(data.user.email);
      setEditing(false);
      setMessage("Profile updated successfully!");

    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  // Change password
  const handlePasswordChange = async (e) => {
    e.preventDefault();
    setMessage("");

    if (!token) {
      setMessage("Please login again.");
      return;
    }

    if (newPassword.length < 6) {
      setMessage("New password must contain at least 6 characters.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        `${API_URL}/api/profile/change-password`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({
            currentPassword,
            newPassword
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Password change failed.");
      }

      setCurrentPassword("");
      setNewPassword("");
      setShowPasswordForm(false);
      setMessage("Password changed successfully!");

    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/";
  };

  return (
    <section className="profile-page">
      <div className="profile-card">

        <div className="profile-avatar">👩</div>

        <h2>My Profile</h2>

        <p className="profile-subtitle">
          Manage your SheSupport account
        </p>

        {message && (
          <p className="profile-message">{message}</p>
        )}

        {/* PROFILE DETAILS */}

        <form onSubmit={handleSave}>
          <label>Full Name</label>

          <input
            type="text"
            value={name}
            disabled={!editing}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <label>Email Address</label>

          <input
            type="email"
            value={email}
            disabled={!editing}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          {editing ? (
            <>
              <button type="submit" disabled={loading}>
                {loading ? "Saving..." : "Save Changes"}
              </button>

              <button
                type="button"
                onClick={() => {
                  const savedUser = getSavedUser();
                  setName(savedUser.name || "");
                  setEmail(savedUser.email || "");
                  setEditing(false);
                  setMessage("");
                }}
              >
                Cancel
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={() => {
                setEditing(true);
                setMessage("");
              }}
            >
              Edit Profile
            </button>
          )}
        </form>

        {/* PASSWORD SECTION */}

        <div className="profile-actions">
          <button
            type="button"
            onClick={() => {
              setShowPasswordForm(!showPasswordForm);
              setMessage("");
            }}
          >
            🔐 Change Password
          </button>

          {showPasswordForm && (
            <form onSubmit={handlePasswordChange}>
              <label>Current Password</label>

              <input
                type="password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                required
              />

              <label>New Password</label>

              <input
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                minLength="6"
                required
              />

              <button type="submit" disabled={loading}>
                {loading ? "Updating..." : "Update Password"}
              </button>
            </form>
          )}
        </div>

        {/* FAVOURITE RESOURCES */}

        <div className="profile-action-item favourites-section">
          <h3>💗 My Favourite Resources</h3>

          <p className="favourite-count">
            You have saved {favourites.length} resource(s).
          </p>

          {favourites.length > 0 ? (
            <div className="favourites-list">
              {favourites.map((item) => {
                const itemId = getResourceId(item);

                return (
                  <div
                    className="favourite-resource-card"
                    key={itemId}
                  >
                    <div className="favourite-resource-info">
                      <span className="favourite-icon">
                        {item.icon || "🌸"}
                      </span>

                      <h4>{item.title}</h4>
                      <p>{item.category}</p>
                      <p>{item.description}</p>
                    </div>

                    <button
                      type="button"
                      className="remove-favourite-btn"
                      onClick={() => removeFavourite(itemId)}
                    >
                      🗑️ Remove
                    </button>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="empty-favourites">
              <span>💔</span>
              <h4>No Favourite Resources Yet</h4>
              <p>
                Visit the Resources page and add your favourite resources.
              </p>
            </div>
          )}
        </div>

        {/* LOGOUT */}

        <button
          className="logout-btn"
          type="button"
          onClick={handleLogout}
        >
          Logout
        </button>

      </div>
    </section>
  );
}

export default UserProfile;



