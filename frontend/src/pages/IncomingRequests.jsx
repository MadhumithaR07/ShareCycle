import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../App.css";

function IncomingRequests() {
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

    fetch(`http://localhost:5000/api/requests/donor/${user.id}`)
      .then((response) => response.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setRequests(data);

          if (data.length === 0) {
            setMessage("No incoming requests found.");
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

  const handleAction = async (requestId, action) => {
    try {
      const response = await fetch(
        `http://localhost:5000/api/requests/${requestId}/${action}`,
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
          📥
        </div>

        <h1>Incoming Requests</h1>

        <p className="auth-subtitle">
          View and manage requests for your shared items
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
                  <strong>Requester:</strong>{" "}
                  {request.requester?.name}
                </p>

                <p>
                  <strong>Email:</strong>{" "}
                  {request.requester?.email}
                </p>

                <p>
                  <strong>Category:</strong>{" "}
                  {request.item?.category}
                </p>

                <p>
                  <strong>Request Status:</strong>{" "}
                  {request.status}
                </p>

                {request.status === "Pending" && (
                  <div>

                    <button
                      className="auth-button"
                      onClick={() =>
                        handleAction(request._id, "approve")
                      }
                    >
                      ✅ Approve Request
                    </button>

                    <button
                      className="auth-button"
                      onClick={() =>
                        handleAction(request._id, "reject")
                      }
                    >
                      ❌ Reject Request
                    </button>

                  </div>
                )}

                {request.status === "Approved" && (
                  <button
                    className="auth-button"
                    onClick={() =>
                      handleAction(request._id, "donate")
                    }
                  >
                    📦 Mark as Donated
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

export default IncomingRequests;