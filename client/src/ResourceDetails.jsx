
function ResourceDetails({ resource, onClose }) {
  if (!resource) return null;

  return (
    <div className="details-overlay">
      <div className="details-card">
        <button onClick={onClose}>Close ✖</button>

        <h2>{resource.title}</h2>

        <p><strong>Category:</strong> {resource.category}</p>

        <p><strong>Description:</strong></p>

        <p>{resource.description}</p>
      </div>
    </div>
  );
}

export default ResourceDetails;
