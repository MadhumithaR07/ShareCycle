import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../App.css";

function ImpactDashboard() {
  const [impact, setImpact] = useState({
    booksReused: 0,
    clothesReused: 0,
    mobilityAids: 0,
    schoolSupplies: 0,
    householdItems: 0,
    peopleHelped: 0,
    totalItemsSaved: 0
  });

  const [message, setMessage] = useState("Loading impact data...");

  useEffect(() => {
    fetch("http://localhost:5000/api/impact")
      .then((response) => response.json())
      .then((data) => {
        if (data.success) {
          setImpact(data.impact);
          setMessage("");
        } else {
          setMessage(data.message || "Failed to load impact data");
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
          🌍
        </div>

        <h1>Impact Dashboard</h1>

        <p className="auth-subtitle">
          See the positive impact created by ShareCycle
        </p>

        {message ? (
          <p>{message}</p>
        ) : (
          <div className="items-list">

            <div className="item-box">
              <h2>📚 Books Reused</h2>
              <h1>{impact.booksReused}</h1>
            </div>

            <div className="item-box">
              <h2>👕 Clothes Reused</h2>
              <h1>{impact.clothesReused}</h1>
            </div>

            <div className="item-box">
              <h2>🦽 Mobility Aids Shared</h2>
              <h1>{impact.mobilityAids}</h1>
            </div>

            <div className="item-box">
              <h2>🎒 School Supplies Reused</h2>
              <h1>{impact.schoolSupplies}</h1>
            </div>

            <div className="item-box">
              <h2>🏠 Household Items Reused</h2>
              <h1>{impact.householdItems}</h1>
            </div>

            <div className="item-box">
              <h2>🤝 People Helped</h2>
              <h1>{impact.peopleHelped}</h1>
            </div>

            <div className="item-box">
              <h2>♻️ Total Items Saved from Waste</h2>
              <h1>{impact.totalItemsSaved}</h1>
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

export default ImpactDashboard;