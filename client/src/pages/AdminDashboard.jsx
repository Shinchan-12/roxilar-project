import { useState, useEffect } from "react";
import api from "../services/api";

function AdminDashboard() {
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [stores, setStores] = useState([]);

  // Fetch existing stores
  useEffect(() => {
    api.get("/stores").then((res) => setStores(res.data));
  }, []);

  const handleAddStore = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      const res = await api.post(
        "/stores",
        { name, address },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setStores([...stores, res.data]); // update UI
      setName("");
      setAddress("");
    } catch (err) {
      console.error("Error adding store:", err);
      alert("Failed to add store");
    }
  };

  return (
    <div>
      <h2>Admin Dashboard</h2>

      <form onSubmit={handleAddStore}>
        <input
          type="text"
          placeholder="Store name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Store address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
        />
        <button type="submit">Add Store</button>
      </form>

      <h3>All Stores</h3>
      <ul>
        {stores.map((s) => (
          <li key={s.id}>{s.name} — {s.address}</li>
        ))}
      </ul>
    </div>
  );
}

export default AdminDashboard;
