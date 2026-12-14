import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "../App.css";

function BrowseItems() {
  const navigate = useNavigate();

  const [items, setItems] = useState([]);
  const [message, setMessage] = useState("Loading items...");

  useEffect(() => {
    fetch("http://localhost:5000/api/items")
      .then((response) => response.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setItems(data);

          if (data.length === 0) {
            setMessage("No items available yet.");
          }
        } else {
          setMessage("Failed to load items.");
        }
      })
      .catch((error) => {
        console.log(error);
        setMessage("Cannot connect to the server");
      });
  }, []);

  const handleRequestClick = (item) => {
    navigate("/request-item", {
      state: {
        item: item
      }
    });
  };

  return (
    <div className="auth-page">

      <div className="auth-card browse-card">

        <div className="auth-logo">
          🔍
        </div>

        <h1>Browse Items</h1>

        <p className="auth-subtitle">
          Find useful items shared by the community
        </p>

        {items.length === 0 ? (
          <p>{message}</p>
        ) : (
          <div className="items-list">

            {items.map((item) => (
              <div className="item-box" key={item._id}>

                <h2>{item.title}</h2>

                <p>
                  <strong>Description:</strong>{" "}
                  {item.description}
                </p>

                <p>
                  <strong>Category:</strong>{" "}
                  {item.category}
                </p>

                <p>
                  <strong>Condition:</strong>{" "}
                  {item.condition}
                </p>

                <p>
                  <strong>Location:</strong>{" "}
                  {item.location}
                </p>

                <p>
                  <strong>Status:</strong>{" "}
                  {item.status}
                </p>

                {item.status === "Available" && (
                  <button
                    className="auth-button"
                    onClick={() => handleRequestClick(item)}
                  >
                    🤝 Request This Item
                  </button>
                )}

              </div>
            ))}

          </div>
        )}

        <Link className="home-link" to="/">
          ← Back to Home
        </Link>

      </div>

    </div>
  );
}

export default BrowseItems;