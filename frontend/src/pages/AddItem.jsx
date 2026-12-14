import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";

function AddItem() {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [condition, setCondition] = useState("");
  const [location, setLocation] = useState("");

  const handleAddItem = async (e) => {
    e.preventDefault();

    const storedUser = localStorage.getItem("user");

    if (!storedUser) {
      alert("Please login first");
      navigate("/login");
      return;
    }

    const user = JSON.parse(storedUser);

    try {
      const response = await fetch("http://localhost:5000/api/items", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          title,
          description,
          category,
          condition,
          location,
          image: "",
          donor: user.id
        })
      });

      const data = await response.json();

      if (response.ok) {
        alert("Item added successfully!");

        setTitle("");
        setDescription("");
        setCategory("");
        setCondition("");
        setLocation("");

        navigate("/");
      } else {
        alert(data.message);
      }
    } catch (error) {
      alert("Cannot connect to the server");
      console.log(error);
    }
  };

  return (
    <div className="auth-page">

      <div className="auth-card">

        <div className="auth-logo">
          ♻️
        </div>

        <h1>Add an Item</h1>

        <p className="auth-subtitle">
          Share something useful with your community
        </p>

        <form onSubmit={handleAddItem}>

          <label>Item Name</label>

          <input
            type="text"
            placeholder="Example: Engineering Books"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />

          <label>Description</label>

          <textarea
            placeholder="Describe the item"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />

          <label>Category</label>

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            required
          >
            <option value="">Select Category</option>
            <option value="Books">Books</option>
            <option value="Clothes">Clothes</option>
            <option value="School Supplies">School Supplies</option>
            <option value="Appliances">Appliances</option>
            <option value="Furniture">Furniture</option>
            <option value="Mobility Aids">Mobility Aids</option>
            <option value="Other">Other</option>
          </select>

          <label>Condition</label>

          <select
            value={condition}
            onChange={(e) => setCondition(e.target.value)}
            required
          >
            <option value="">Select Condition</option>
            <option value="New">New</option>
            <option value="Like New">Like New</option>
            <option value="Good">Good</option>
            <option value="Used">Used</option>
          </select>

          <label>Location</label>

          <input
            type="text"
            placeholder="Example: Chennai"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            required
          />

          <button className="auth-button" type="submit">
            Add Item
          </button>

        </form>

        <button
          className="home-link"
          onClick={() => navigate("/")}
        >
          ← Back to Home
        </button>

      </div>

    </div>
  );
}

export default AddItem;