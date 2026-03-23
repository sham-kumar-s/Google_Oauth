// src/pages/Dashboard.jsx
import React, { useEffect, useState } from "react";

const Dashboard = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const token = params.get("token");

    if (token) {
      localStorage.setItem("token", token);
      window.history.replaceState({}, document.title, "/dashboard");
    }

    // Decode basic user info (optional)
    const storedToken = localStorage.getItem("token");

    if (storedToken) {
      const payload = JSON.parse(atob(storedToken.split(".")[1]));
      setUser(payload);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/";
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Dashboard</h2>

      {user ? (
        <>
          <p>User ID: {user.id}</p>
          <p>Email: {user.email}</p>

          <button onClick={handleLogout}>Logout</button>
        </>
      ) : (
        <p>Loading...</p>
      )}
    </div>
  );
};

export default Dashboard;