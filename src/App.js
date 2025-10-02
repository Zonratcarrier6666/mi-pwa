import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import NavBarr from "./components/NavBarr";
import Promociones from "./components/Promociones";

import CatalogoRefacciones from "./pages/CatalogoRefacciones";
import CatalogoVehiculos from "./pages/CatalogoVehiculos";
import ConsultorFallas from "./pages/ConsultorFallas";
import Carrito from "./pages/Carrito";

// 👇 Importa el provider del carrito
import { CartProvider } from "./context/CartContext";

function App() {
  return (
    <CartProvider>
      <Router>
        {/* Navbar siempre visible */}
        <NavBarr />

        {/* Contenedor principal */}
        <div className="container mt-4">
          <Routes>
            {/* Página de catálogo de refacciones */}
            <Route
              path="/"
              element={
                <>
                  <Promociones />
                  <CatalogoRefacciones />
                </>
              }
            />

            {/* Página de catálogo de vehículos */}
            <Route path="/vehiculos" element={<CatalogoVehiculos />} />

            {/* Página del consultor de fallas */}
            <Route path="/consultor" element={<ConsultorFallas />} />

            {/* Página del carrito */}
            <Route path="/carrito" element={<Carrito />} />
          </Routes>
        </div>
      </Router>
    </CartProvider>
  );
}

export default App;
