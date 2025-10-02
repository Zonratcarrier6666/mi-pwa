// src/pages/ConsultorFallas.jsx
import React, { useState, useEffect } from "react";
import fallas from "./fallas";

function ConsultorFallas() {
  const [fallaSeleccionada, setFallaSeleccionada] = useState(null);
  const [busqueda, setBusqueda] = useState("");
  const [fallasFiltradas, setFallasFiltradas] = useState(fallas);

  useEffect(() => {
    if (busqueda.trim() === "") {
      setFallasFiltradas(fallas);
    } else {
      const filtradas = fallas.filter((falla) =>
        falla.nombre.toLowerCase().includes(busqueda.toLowerCase())
      );
      setFallasFiltradas(filtradas);
    }
  }, [busqueda]);

  const abrirModal = (falla) => setFallaSeleccionada(falla);
  const cerrarModal = () => setFallaSeleccionada(null);

  return (
    <div className="container py-4">
      <h2 className="mb-4">Consultor de fallas comunes</h2>

      {/* Barra de búsqueda */}
      <input
        type="text"
        className="form-control mb-4"
        placeholder="🔎 Busca una falla por nombre..."
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
      />

      {fallasFiltradas.length > 0 ? (
        fallasFiltradas.map((falla, index) => (
          <div key={index} className="card mb-3 shadow-sm">
            <div className="row g-0">
              <div className="col-md-4">
                <img
                  src={falla.imagen}
                  className="img-fluid rounded-start"
                  alt={falla.nombre}
                  style={{ objectFit: "cover", height: "150px", width: "100%" }}
                />
              </div>
              <div className="col-md-8">
                <div className="card-body">
                  <h5 className="card-title">{falla.nombre}</h5>
                  <p><strong>Causas:</strong> {falla.causas.join(", ")}</p>
                  <button className="btn btn-info" onClick={() => abrirModal(falla)}>
                    Ver detalles
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))
      ) : (
        <p className="text-muted">No se encontraron fallas que coincidan con tu búsqueda.</p>
      )}

      {/* Modal */}
      {fallaSeleccionada && (
        <div
          className="modal fade show d-block"
          tabIndex="-1"
          style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
          onClick={cerrarModal}
        >
          <div
            className="modal-dialog modal-lg modal-dialog-centered"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">{fallaSeleccionada.nombre}</h5>
                <button type="button" className="btn-close" onClick={cerrarModal}></button>
              </div>
              <div className="modal-body">
                <img
                  src={fallaSeleccionada.imagen}
                  alt={fallaSeleccionada.nombre}
                  className="img-fluid rounded mb-3"
                  style={{ maxHeight: "250px", objectFit: "cover", width: "100%" }}
                />
                <p><strong>Causas:</strong> {fallaSeleccionada.causas.join(", ")}</p>
                <p><strong>Piezas necesarias:</strong> {fallaSeleccionada.piezas.join(", ")}</p>
                <p><strong>Herramientas:</strong> {fallaSeleccionada.herramientas.join(", ")}</p>
                <p><strong>Pasos para reparar:</strong></p>
                <ol>
                  {fallaSeleccionada.pasos.map((paso, i) => (
                    <li key={i}>{paso}</li>
                  ))}
                </ol>
                <p><strong>Advertencias:</strong> {fallaSeleccionada.advertencias.join(" ")}</p>
                <p><strong>Precauciones:</strong> {fallaSeleccionada.precauciones.join(" ")}</p>
                <p><strong>Recomendaciones:</strong> {fallaSeleccionada.recomendaciones.join(" ")}</p>
              </div>
              <div className="modal-footer">
                <button className="btn btn-secondary" onClick={cerrarModal}>
                  Cerrar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
export default ConsultorFallas;
