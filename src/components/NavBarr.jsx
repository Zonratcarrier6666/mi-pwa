import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext"; // 👈

function NavBarr() {
  const { cart } = useCart();

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container d-flex align-items-center">
        <Link className="navbar-brand d-flex align-items-center" to="/">
          <img
            src="/img/LogoLLanta.png"
            alt="Logo Zona Auto"
            style={{ height: "40px", marginRight: "10px" }}
          />
          ZONA AUTO
        </Link>

        <div className="collapse navbar-collapse">
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link className="nav-link" to="/">Refacciones</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/vehiculos">Vehículos</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/consultor">Consultor</Link>
            </li>
            <li className="nav-item">
              <Link to="/carrito" className="btn btn-outline-light position-relative">
                🛒 Carrito
                {cart.length > 0 && (
                  <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                    {cart.length}
                  </span>
                )}
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default NavBarr;
