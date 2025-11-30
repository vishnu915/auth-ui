import React from "react";
import { useNavigate } from "react-router-dom";

function Welcome() {
  const navigate = useNavigate();
  const email = localStorage.getItem("email");

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Welcome, {email} 🎉</h1>
      <button 
        onClick={handleLogout}
        style={{ padding: "10px", background: "red", color: "white", border: "none" }}
      >
        Logout
      </button>
    </div>
  );
}

export default Welcome;
