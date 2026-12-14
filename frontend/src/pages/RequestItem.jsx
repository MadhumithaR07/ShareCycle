import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "../App.css";

function RequestItem() {
  const location = useLocation();
  const navigate = useNavigate();

  const item = location.state?.item;

  const [loading, setLoading] = useState(false);

  const handleRequest = async () => {
    const storedUser = localStorage.getItem("user");

    if (!storedUser) {
      alert("Please login first");
      navigate("/login");
      return;
    }

    if (!item) {
      alert("Item not found");
      return;
    }

    const user = JSON.parse(storedUser);

    setLoading(true);

    try {
      const response = await fetch("http://localhost:5000/api/requests", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          item: item._id,
          requester: user.id
        })
      });

      const data = await response.json();

      if (response.ok) {
        alert("Item request submitted successfully!");
        navigate("/browse-items");
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.log(error);
      alert("Cannot connect to the server");
    } finally {
      setLoading(false);
    }
  };

  if (!item) {
    return (
      <div className="auth-page">

        <div className="auth-card">

          <h1>Item Not Found</h1>

          <button
            className="auth-button"
            onClick={() => navigate("/browse-items")}
          >
            Back to Browse Items
          </button>

        </div>

      </div>
    );
  }

  return (
    <div className="auth-page">

      <div className="auth-card">

        <div className="auth-logo">
          🤝
        </div>

        <h1>Request Item</h1>

        <p className="auth-subtitle">
          Request this item from the community
        </p>

        <h2>{item.title}</h2>

        <p>
          <strong>Description:</strong> {item.description}
        </p>

        <p>
          <strong>Category:</strong> {item.category}
        </p>

        <p>
          <strong>Condition:</strong> {item.condition}
        </p>

        <p>
          <strong>Location:</strong> {item.location}
        </p>

        <p>
          <strong>Status:</strong> {item.status}
        </p>

        <button
          className="auth-button"
          onClick={handleRequest}
          disabled={loading}
        >
          {loading ? "Submitting..." : "Request This Item"}
        </button>

        <button
          className="home-link"
          onClick={() => navigate("/browse-items")}
        >
          ← Back to Browse Items
        </button>

      </div>

    </div>
  );
}

export default RequestItem;