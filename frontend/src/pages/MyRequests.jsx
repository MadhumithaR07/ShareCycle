import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../App.css";

function MyRequests() {
  const [requests, setRequests] = useState([]);
  const [message, setMessage] = useState("Loading requests...");

  useEffect(() => {
    loadRequests();
  }, []);

  const loadRequests = () => {
    const storedUser = localStorage.getItem("user");

    if (!storedUser) {
      setMessage("Please login first");
      return;
    }

    const user = JSON.parse(storedUser);

    fetch(`http://localhost:5000/api/requests/${user.id}`)
      .then((response) => response.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setRequests(data);

          if (data.length === 0) {
            setMessage("No requests found.");
          }
        } else {
          setMessage(data.message || "Failed to load requests.");
        }
      })
      .catch((error) => {
        console.log(error);
        setMessage("Cannot connect to the server");
      });
  };

  const handleReceive = async (requestId) => {
    try {
      const response = await fetch(
        `http://localhost:5000/api/requests/${requestId}/receive`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json"
          }
        }
      );

      const data = await response.json();

      if (response.ok) {
        alert(data.message);
        loadRequests();
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.log(error);
      alert("Cannot connect to the server");
    }
  };

  return (
    <div className="auth-page">

      <div className="auth-card browse-card">

        <div className="auth-logo">
          📋
        </div>

        <h1>My Requests</h1>

        <p className="auth-subtitle">
          View and manage the items you requested
        </p>

        {requests.length === 0 ? (
          <p>{message}</p>
        ) : (
          <div className="items-list">

            {requests.map((request) => (
              <div className="item-box" key={request._id}>

                <h2>
                  {request.item?.title}
                </h2>

                <p>
                  <strong>Category:</strong>{" "}
                  {request.item?.category}
                </p>

                <p>
                  <strong>Location:</strong>{" "}
                  {request.item?.location}
                </p>

                <p>
                  <strong>Donor:</strong>{" "}
                  {request.donor?.name}
                </p>

                <p>
                  <strong>Request Status:</strong>{" "}
                  {request.status}
                </p>

                {request.status === "Donated" && (
                  <button
                    className="auth-button"
                    onClick={() => handleReceive(request._id)}
                  >
                    📦 Mark as Received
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

export default MyRequests;