// client/src/pages/Home.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";

const Home = () => {
  const user = JSON.parse(localStorage.getItem("user"));
  const name = user?.name || "Guest";
  const navigate = useNavigate();

  const goToStores = () => {
    navigate("/stores");
  };

  return (
    <div className="home-page">
      <h1>Welcome {name}!</h1>
      <p>Explore our stores and enjoy........</p>
      <button className="btn-go-stores" onClick={goToStores}>
        Go to Stores
      </button>
    </div>
  );
};

export default Home;
