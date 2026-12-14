import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../App.css";

function AdminDashboard() {
  const [stats, setStats] = useState({
    users: 0,
    items: 0,
    requests: 0,
    approved: 0,
    donated: 0,
    received: 0
  });

  const [message, setMessage] = useState("Loading dashboard...");

  useEffect(() => {
    fetch("http://localhost:5000/api/admin/stats")
      .then((response) => response.json())
      .then((data) => {
        if (data.success) {
          setStats(data.stats);
          setMessage("");
        } else {
          setMessage(data.message || "Failed to load dashboard");
        }
      })
      .catch((error) => {
        console.log(error);
        setMessage("Cannot connect to the server");
      });
  }, []);

  return (
    <div className="auth-page">

      <div className="auth-card browse-card">

        <div className="auth-logo">
          👨‍💼
        </div>

        <h1>Admin Dashboard</h1>

        <p className="auth-subtitle">
          ShareCycle system overview
        </p>

        {message ? (
          <p>{message}</p>
        ) : (
          <div className="items-list">

            <div className="item-box">
              <h2>👥 Total Users</h2>
              <h1>{stats.users}</h1>
            </div>

            <div className="item-box">
              <h2>📦 Total Items</h2>
              <h1>{stats.items}</h1>
            </div>

            <div className="item-box">
              <h2>📋 Total Requests</h2>
              <h1>{stats.requests}</h1>
            </div>

            <div className="item-box">
              <h2>✅ Approved Requests</h2>
              <h1>{stats.approved}</h1>
            </div>

            <div className="item-box">
              <h2>📦 Donated Items</h2>
              <h1>{stats.donated}</h1>
            </div>

            <div className="item-box">
              <h2>🎁 Received Items</h2>
              <h1>{stats.received}</h1>
            </div>

          </div>
        )}

        <Link className="home-link" to="/">
          ← Back to Home
        </Link>

      </div>

    </div>
  );
}

export default AdminDashboard;