
import { useEffect, useState } from "react";
import "./Resources.css";

// Backend URL for local development and Render deployment
const API_URL = `${import.meta.env.VITE_API_URL || "http://localhost:5000"}/api/resources`;

// Safely read saved favourites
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

// Supports both MongoDB IDs and older local IDs
const getResourceId = (item) => item?._id || item?.id;

function Resources({ search = "", setSearch }) {
  const [resources, setResources] = useState([]);
  const [category, setCategory] = useState("All");
  const [selectedResource, setSelectedResource] = useState(null);
  const [favourites, setFavourites] = useState(getSavedFavourites);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const categories = [
    { name: "All", icon: "🌸" },
    { name: "Women's Rights", icon: "⚖️" },
    { name: "Government Schemes", icon: "🏛️" },
    { name: "Helplines", icon: "☎️" },
    { name: "Support Organizations", icon: "🤝" }
  ];

  // Fetch resources from MongoDB through backend API
  useEffect(() => {
    const fetchResources = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error("Unable to load resources.");
        }

        const data = await response.json();

        setResources(Array.isArray(data) ? data : []);
      } catch (err) {
        setError(
          "Unable to connect to the server. Please start the backend server and try again."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchResources();
  }, []);

  // Save favourites and notify other components
  const updateFavourites = (updatedFavourites) => {
    setFavourites(updatedFavourites);

    localStorage.setItem(
      "sheSupportFavourites",
      JSON.stringify(updatedFavourites)
    );

    window.dispatchEvent(
      new Event("sheSupportFavouritesUpdated")
    );
  };

  // Add or remove a favourite
  const toggleFavourite = (item) => {
    const itemId = getResourceId(item);

    const alreadySaved = favourites.some(
      (fav) => getResourceId(fav) === itemId
    );

    let updatedFavourites;

    if (alreadySaved) {
      updatedFavourites = favourites.filter(
        (fav) => getResourceId(fav) !== itemId
      );
    } else {
      updatedFavourites = [...favourites, item];
    }

    updateFavourites(updatedFavourites);
  };

  const isFavourite = (id) => {
    return favourites.some(
      (fav) => getResourceId(fav) === id
    );
  };

  // Search and category filtering
  const filteredResources = resources.filter((item) => {
    const searchText = search.toLowerCase().trim();

    const matchesSearch =
      (item.title || "").toLowerCase().includes(searchText) ||
      (item.description || "").toLowerCase().includes(searchText) ||
      (item.category || "").toLowerCase().includes(searchText);

    const matchesCategory =
      category === "All" || item.category === category;

    return matchesSearch && matchesCategory;
  });

  const clearFilters = () => {
    setCategory("All");
    setSearch?.("");
  };

  return (
    <section className="resources" id="resources">

      {loading ? (
        <div className="no-resources">
          <h3>Loading Resources...</h3>
          <p>Please wait while we load the resources.</p>
        </div>
      ) : error ? (
        <div className="no-resources">
          <span>⚠️</span>
          <h3>Unable to Load Resources</h3>
          <p>{error}</p>
          <button
            type="button"
            onClick={() => window.location.reload()}
          >
            Try Again
          </button>
        </div>
      ) : selectedResource ? (
        <div className="resource-details">

          <button
            className="back-button"
            onClick={() => setSelectedResource(null)}
          >
            ← Back to Resources
          </button>

          <div className="detail-icon">
            {selectedResource.icon || "🌸"}
          </div>

          <span className="detail-category">
            {selectedResource.category}
          </span>

          <h2>{selectedResource.title}</h2>

          <p>{selectedResource.fullDescription || selectedResource.description}</p>

          <h3>Eligibility</h3>
          <p>
            {selectedResource.eligibility || "Please check the official website for eligibility details."}
          </p>

          <h3>Benefits and Support</h3>

          <ul>
            {(Array.isArray(selectedResource.benefits)
              ? selectedResource.benefits
              : []
            ).map((benefit, index) => (
              <li key={index}>✓ {benefit}</li>
            ))}
          </ul>

          <button
            type="button"
            className="favourite-btn"
            onClick={() => toggleFavourite(selectedResource)}
          >
            {isFavourite(getResourceId(selectedResource))
              ? "❤️ Saved to Favourites"
              : "♡ Add to Favourites"}
          </button>

          {selectedResource.phone && (
            <div className="detail-phone">
              <h3>Helpline Number</h3>
              <a href={`tel:${selectedResource.phone}`}>
                📞 Call {selectedResource.phone}
              </a>
            </div>
          )}

          {selectedResource.link && (
            <>
              <h3>Official Information</h3>

              <a
                className="official-link"
                href={selectedResource.link}
                target="_blank"
                rel="noopener noreferrer"
              >
                Visit Official Website ↗
              </a>
            </>
          )}

        </div>
      ) : (
        <>
          <div className="resources-heading">
            <span>KNOWLEDGE IS POWER</span>
            <h2>Explore Our Resources</h2>
            <p>
              Find information, guidance and support for a safer and stronger future.
            </p>
          </div>

          <div className="resource-category-list">
            {categories.map((item) => (
              <button
                key={item.name}
                className={category === item.name ? "category-active" : ""}
                onClick={() => setCategory(item.name)}
              >
                {item.icon} {item.name}
              </button>
            ))}
          </div>

          <div className="resource-filters">
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              aria-label="Filter resources by category"
            >
              {categories.map((item) => (
                <option key={item.name} value={item.name}>
                  {item.name}
                </option>
              ))}
            </select>

            <button onClick={clearFilters}>
              Clear Filters ↺
            </button>
          </div>

          <p className="resource-count">
            Showing <strong>{filteredResources.length}</strong> of{" "}
            {resources.length} resources
          </p>

          <div className="resources-container">
            {filteredResources.length > 0 ? (
              filteredResources.map((item) => {
                const itemId = getResourceId(item);

                return (
                  <div className="resource-card" key={itemId}>

                    <div className="resource-icon">
                      {item.icon || "🌸"}
                    </div>

                    <span className="resource-category">
                      {item.category}
                    </span>

                    <h3>{item.title}</h3>

                    <p>{item.description}</p>

                    <button
                      type="button"
                      onClick={() => setSelectedResource(item)}
                    >
                      Read More →
                    </button>

                    <button
                      type="button"
                      className="favourite-btn"
                      onClick={() => toggleFavourite(item)}
                    >
                      {isFavourite(itemId)
                        ? "❤️ Saved"
                        : "♡ Add to Favourites"}
                    </button>

                  </div>
                );
              })
            ) : (
              <div className="no-resources">
                <span>🔍</span>
                <h3>No Resources Found</h3>
                <p>
                  {resources.length === 0
                    ? "No resources are available in the database yet."
                    : "Try another search word or category."}
                </p>
                <button onClick={clearFilters}>
                  Clear Search
                </button>
              </div>
            )}
          </div>
        </>
      )}

    </section>
  );
}

export default Resources;



