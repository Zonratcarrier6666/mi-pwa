// src/components/Promociones.js
import React, { useState, useEffect } from "react";
import promociones from "../pages/promos";

function Promociones() {
  const [index, setIndex] = useState(0);
  const itemsToShow = 2; // mostramos 2 cards a la vez
  const total = promociones.length;

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % total);
    }, 5000); // cada 5 segundos
    return () => clearInterval(interval);
  }, [total]);

  const getVisiblePromos = () => {
    const visible = [];
    for (let i = 0; i < itemsToShow; i++) {
      visible.push(promociones[(index + i) % total]);
    }
    return visible;
  };

  return (
    <section className="container py-5">
      <h2 className="mb-4">🔥 Promociones</h2>
      <div className="row justify-content-center">
        {getVisiblePromos().map((promo) => (
          <div key={promo.id} className="col-md-5 mb-3">
            <div className="card h-100 shadow-sm">
              <img
                src={promo.imagen}
                className="card-img-top"
                alt={promo.titulo}
                style={{ height: "200px", objectFit: "cover" }}
              />
              <div className="card-body">
                <h5 className="card-title">{promo.titulo}</h5>
                <p className="card-text">{promo.descripcion}</p>
                <button className="btn btn-success">Aprovechar</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Promociones;
