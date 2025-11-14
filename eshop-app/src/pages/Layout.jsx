// src/components/Layout.jsx
import React, { useState, useEffect } from "react";
import Navbar from "../components/ui/Navbar";
import Footer from "../components/ui/Footer";

function Layout({ children }) {
  const [showFooter, setShowFooter] = useState(false);

  // 👇 Detect when user reaches the bottom
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const windowHeight = window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;

      // If user scrolled to bottom (small buffer of 50px)
      if (scrollTop + windowHeight >= docHeight - 50) {
        setShowFooter(true);
      } else {
        setShowFooter(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const layoutStyle = {
    display: "flex",
    flexDirection: "column",
    minHeight: "100vh",
  };

  const contentStyle = {
    flex: 1,
    marginTop: "80px", // matches navbar height
    padding: "20px",
  };

  return (
    <div style={layoutStyle}>
      <Navbar />
      <main style={contentStyle}>{children}</main>

      {/* 👇 Show footer only when scrolled to bottom */}
      {showFooter && <Footer />}
    </div>
  );
}

export default Layout;
