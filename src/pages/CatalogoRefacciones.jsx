// src/components/BuscadorRefacciones.js
import React, { useState, useEffect } from "react";
import refacciones from "../pages/refacciones"; // Array real importado
import { useCart } from "../context/CartContext";

function BuscadorRefacciones() {
  const { addToCart } = useCart();
  const [busqueda, setBusqueda] = useState("");
  const [resultados, setResultados] = useState(refacciones);
  const [refaccionSeleccionada, setRefaccionSeleccionada] = useState(null);

  // 🔎 Filtro de búsqueda
  useEffect(() => {
    if (busqueda.trim() === "") {
      setResultados(refacciones);
    } else {
      const filtrados = refacciones.filter((ref) =>
        ref.nombre.toLowerCase().includes(busqueda.toLowerCase())
      );
      setResultados(filtrados);
    }
  }, [busqueda]);

  return (
    <section id="catalogo" className="container py-5">
      <h2 className="mb-3">🔎 Buscar Refacciones</h2>
      <input
        type="text"
        className="form-control"
        placeholder="Escribe el nombre de la refacción..."
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
      />

      <div className="row mt-4">
        {resultados.length > 0 ? (
          resultados.map((ref) => (
            <div key={ref.id} className="col-md-4 mb-3">
              <div className="card h-100">
                <img
                  src={ref.imagen}
                  alt={ref.nombre}
                  className="card-img-top"
                  style={{ height: "200px", objectFit: "cover" }}
                />
                <div className="card-body">
                  <h5 className="card-title">{ref.nombre}</h5>
                  <p className="card-text">{ref.descripcion}</p>
                  <p className="card-text">${ref.precio}</p>
                  <p className="text-muted">
                    Stock: {ref.stock} {ref.unidad}
                  </p>
                  <button
                    className="btn btn-info me-2"
                    onClick={() => setRefaccionSeleccionada(ref)}
                  >
                    Ver detalles
                  </button>
<button
                  className="btn btn-primary"
                  onClick={() => addToCart(ref)}
                >
                  Agregar al carrito
                </button>                </div>
              </div>
            </div>
          ))
        ) : (
          <p className="text-muted">No se encontraron resultados.</p>
        )}
      </div>
      {/* Modal manual con Bootstrap */}
      {refaccionSeleccionada && (
        <div
          className="modal fade show d-block"
          tabIndex="-1"
          style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
          onClick={() => setRefaccionSeleccionada(null)}
        >
          <div
            className="modal-dialog modal-lg modal-dialog-centered"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">
                  {refaccionSeleccionada.nombre}
                </h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setRefaccionSeleccionada(null)}
                ></button>
              </div>
              <div className="modal-body">
                <img
                  src={refaccionSeleccionada.imagen}
                  alt={refaccionSeleccionada.nombre}
                  className="img-fluid rounded mb-3"
                  style={{ maxHeight: "250px", objectFit: "cover", width: "100%" }}
                />
                <p><strong>Descripción:</strong> {refaccionSeleccionada.descripcion}</p>
                <p><strong>Unidad:</strong> {refaccionSeleccionada.unidad}</p>
                <p><strong>Stock disponible:</strong> {refaccionSeleccionada.stock}</p>
              </div>
              <div className="modal-footer">
                <button
                  className="btn btn-secondary"
                  onClick={() => setRefaccionSeleccionada(null)}
                >
                  Cerrar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default BuscadorRefacciones;
