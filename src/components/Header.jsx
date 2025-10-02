// src/components/Header.js
import React from "react";

function Header() {
  const heroStyle = {
    backgroundImage:
      "url('https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1400&q=80')",
    backgroundSize: "cover",
    backgroundPosition: "center",
  };

  return (
    <header className="text-center text-white py-5" style={heroStyle}>
      <div className="container hero-overlay p-4 rounded">
        <h1 className="display-5 text-center">Refaccionaria El Turbo</h1>
        <p className="lead">
          Encuentra refacciones y accesorios con calculadoras de precio y
          financiamiento integradas.
        </p>
      </div>
    </header>
  );
}

export default Header;
