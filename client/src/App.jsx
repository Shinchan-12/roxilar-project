import { Routes, Route, Link } from "react-router-dom";
import Stores from "./pages/Stores";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/home";
import "./App.css";

function App() {
  // Get user info from localStorage
  const user = JSON.parse(localStorage.getItem("user"));
  const role = user?.role || "guest"; // default to guest if not logged in

  return (
    <div className="app">
      <nav className="navbar">
        <div className="logo-container">
          <h2 className="logo">Roxilar Canteen</h2>
          <span className="user-role">({role})</span>
        </div>

        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/stores">Stores</Link>
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/stores" element={<Stores />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </div>
  );
}

export default App;
