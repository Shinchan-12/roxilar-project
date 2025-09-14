import React, { useEffect, useState } from "react";
import api from "../services/api";
import "./Stores.css"; 

function Stores() {
  const [stores, setStores] = useState([]);
  const [ratings, setRatings] = useState([]);
  const [selectedStore, setSelectedStore] = useState(null);
  const [rating, setRating] = useState(""); 
  const [newStoreName, setNewStoreName] = useState("");
  const [newStoreAddress, setNewStoreAddress] = useState("");
  const [adminAction, setAdminAction] = useState(""); // "add" or "view"
  const role = JSON.parse(localStorage.getItem("user"))?.role || "guest";

  useEffect(() => {
    fetchStores();
  }, []);

  const fetchStores = async () => {
    try {
      const res = await api.get("/stores");
      setStores(res.data);
    } catch (err) {
      console.error("Error fetching stores", err);
    }
  };

  const handleViewRatings = async (storeId) => {
    try {
      const res = await api.get(`/ratings/${storeId}`);
      setRatings(res.data.ratings || res.data); // backend returns ratings array
      setSelectedStore(storeId);
    } catch (err) {
      console.error("Error fetching ratings", err);
    }
  };

  const handleSubmitRating = async () => {
    if (!rating || !selectedStore) return;
    try {
      await api.post("/ratings", {
        storeId: selectedStore.id,
        rating: parseInt(rating, 10),
      });
      alert("Rating submitted!");
      setSelectedStore(null);
      setRating("");
    } catch (err) {
      console.error("Error submitting rating", err);
      alert("Failed to submit rating");
    }
  };

  const handleAddStore = async () => {
  if (!newStoreName || !newStoreAddress) return alert("Enter name and address");
  try {
    const token = localStorage.getItem("token");
    const res = await api.post(
      "/stores",
      { name: newStoreName, address: newStoreAddress },
      { headers: { Authorization: `Bearer ${token}` } }
    );
    alert("Store added!");
    setStores([...stores, res.data]);
    setNewStoreName("");
    setNewStoreAddress("");
    setAdminAction(""); // close form
  } catch (err) {
    console.error(err);
    alert("Failed to add store");
  }
};


  return (
    <div className="stores-page">
      <h1 className="stores-heading">Stores</h1>

      {/* Admin: choose action */}
      {role === "admin" && !adminAction && (
        <div className="admin-options">
          <button className="btn" onClick={() => setAdminAction("add")}>Add Store</button>
          <button className="btn" onClick={() => setAdminAction("view")}>View Ratings</button>
        </div>
      )}

      {/* Admin Add Store Form */}
      {role === "admin" && adminAction === "add" && (
        <div className="add-store">
          <h3>Add New Store</h3>
          <input
            type="text"
            placeholder="Store Name"
            value={newStoreName}
            onChange={(e) => setNewStoreName(e.target.value)}
          />
          <input
            type="text"
            placeholder="Store Address"
            value={newStoreAddress}
            onChange={(e) => setNewStoreAddress(e.target.value)}
          />
          <div className="admin-buttons">
            <button className="btn add-store-btn" onClick={handleAddStore}>Add Store</button>
            <button className="btn cancel" onClick={() => setAdminAction("")}>Cancel</button>
          </div>
        </div>
      )}

      {/* Stores list */}
      {(role !== "admin" || adminAction === "view") && (
        <div className="stores-container">
          {stores.map((store) => (
            <div key={store.id} className="store-card">
              <h3>{store.name}</h3>
              <p>{store.address}</p>

              {role === "user" && (
                <button className="btn give-rating" onClick={() => setSelectedStore(store)}>Give Rating</button>
              )}

              {(role === "admin" || role === "owner") && adminAction === "view" && (
                <button className="btn view-ratings" onClick={() => handleViewRatings(store.id)}>View Ratings</button>
              )}
            </div>
          ))}
        </div>
      )}

      {/* User Rating Modal */}
      {selectedStore && role === "user" && (
        <div className="modal">
          <div className="modal-content">
            <h2>Rate {selectedStore.name}</h2>
            <input
              type="number"
              min="1"
              max="5"
              value={rating}
              onChange={(e) => setRating(e.target.value)}
            />
            <div className="modal-buttons">
              <button className="btn submit" onClick={handleSubmitRating}>Submit</button>
              <button className="btn cancel" onClick={() => setSelectedStore(null)}>Cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* Admin / Owner Ratings Modal */}
      {(selectedStore && (role === "admin" || role === "owner")) && (
        <div className="modal">
          <div className="modal-content">
            <h2>
              Ratings for {stores.find((s) => s.id === selectedStore)?.name || "this store"}
            </h2>
            {ratings.length === 0 ? (
              <p>No ratings yet.</p>
            ) : (
              <ul>
                {ratings.map((r, i) => (
                  <li key={i}>⭐ {r.rating}</li>
                ))}
              </ul>
            )}
            <button className="btn cancel" onClick={() => setSelectedStore(null)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Stores;
