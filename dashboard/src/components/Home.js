import React, { useState, useEffect } from "react";
import axios from "axios";

import Dashboard from "./Dashboard";
import TopBar from "./TopBar";

const Home = () => {
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    axios
      .get("http://localhost:3000/auth/me", {
        withCredentials: true,
      })
      .then((res) => {
        setIsAuthenticated(true);
        setLoading(false);
      })
      .catch((err) => {
        setIsAuthenticated(false);
        setLoading(false);
        window.location.href = "http://localhost:5173/login";
      });
  }, []);

  if (loading) {
    return <div style={{ padding: "20px", textAlign: "center" }}>Loading...</div>;
  }

  if (!isAuthenticated) {
    return null;
  }

  return (
    <>
      <TopBar />
      <Dashboard />
    </>
  );
};

export default Home;
