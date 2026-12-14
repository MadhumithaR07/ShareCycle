import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import AddItem from "./pages/AddItem";
import BrowseItems from "./pages/BrowseItems";
import RequestItem from "./pages/RequestItem";
import MyRequests from "./pages/MyRequests";
import IncomingRequests from "./pages/IncomingRequests";
import AdminDashboard from "./pages/AdminDashboard";
import ImpactDashboard from "./pages/ImpactDashboard";

function App() {
  return (
    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route path="/add-item" element={<AddItem />} />

        <Route path="/browse-items" element={<BrowseItems />} />

        <Route path="/request-item" element={<RequestItem />} />

        <Route path="/my-requests" element={<MyRequests />} />

        <Route
          path="/incoming-requests"
          element={<IncomingRequests />}
        />

        <Route
          path="/admin-dashboard"
          element={<AdminDashboard />}
        />

        <Route
          path="/impact-dashboard"
          element={<ImpactDashboard />}
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;