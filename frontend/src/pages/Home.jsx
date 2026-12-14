import "../App.css";

function Home() {
  return (
    <div className="app">

      <nav className="navbar">
        <div className="logo">
          🌱 ShareCycle
        </div>

        <div className="nav-buttons">
          <a href="/login">
            <button>Login</button>
          </a>

          <a href="/register">
            <button>Register</button>
          </a>
        </div>
      </nav>

      <section className="hero">

        <h1>🌱 ShareCycle ♻️</h1>

        <h2>
          Share Useful. Reduce Waste. Help People.
        </h2>

        <p>
          Share books, clothes, furniture, appliances, mobility aids
          and other useful items with people in your community.
        </p>

        <div className="hero-buttons">
  <a href="/browse-items">
    <button className="browse">
      🔍 Browse Items
    </button>
  </a>

  <a href="/add-item">
    <button className="add">
      ➕ Add an Item
    </button>
  </a>

  <a href="/impact-dashboard">
    <button className="browse">
      🌍 View Impact
    </button>
  </a>
</div>

      </section>

      <section className="features">

        <div className="card">
          <div className="card-icon">📚</div>
          <h3>Share Items</h3>
          <p>
            Post useful items that you no longer need
            and give them a second life.
          </p>
        </div>

        <div className="card">
          <div className="card-icon">🤝</div>
          <h3>Help Others</h3>
          <p>
            Find useful items shared by people
            in your local community.
          </p>
        </div>

        <div className="card">
          <div className="card-icon">♻️</div>
          <h3>Reuse</h3>
          <p>
            Reduce waste by reusing products
            instead of throwing them away.
          </p>
        </div>

        <div className="card">
          <div className="card-icon">🌍</div>
          <h3>Make an Impact</h3>
          <p>
            Track the number of items reused
            and people helped through ShareCycle.
          </p>
        </div>

      </section>

      <section className="impact">

        <h2>🌱 ShareCycle Impact</h2>

        <div className="impact-container">

          <div className="impact-box">
            <div className="impact-icon">📚</div>
            <div className="impact-number">42+</div>
            <p>Books Reused</p>
          </div>

          <div className="impact-box">
            <div className="impact-icon">👕</div>
            <div className="impact-number">25+</div>
            <p>Items Donated</p>
          </div>

          <div className="impact-box">
            <div className="impact-icon">🦽</div>
            <div className="impact-number">8+</div>
            <p>Mobility Aids Shared</p>
          </div>

          <div className="impact-box">
            <div className="impact-icon">🤝</div>
            <div className="impact-number">64+</div>
            <p>People Helped</p>
          </div>

        </div>

        <div className="total-impact">
          <h3>87+</h3>
          <p>Total Items Saved from Waste</p>
        </div>

      </section>

      <footer className="footer">
        <h3>🌱 ShareCycle</h3>
        <p>
          Community Resource Sharing & Reuse Platform
        </p>
        <p>
          © 2026 ShareCycle. All Rights Reserved.
        </p>
      </footer>

    </div>
  );
}

export default Home;