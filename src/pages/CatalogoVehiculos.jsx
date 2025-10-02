import React, { useState } from "react";
import vehiculos from "./vehiculos";
import "bootstrap/dist/css/bootstrap.min.css";
import { useCart } from "../context/CartContext";


function CatalogoVehiculos() {
  const { addToCart } = useCart();
  const [vehiculoSeleccionado, setVehiculoSeleccionado] = useState(null);
  const [busqueda, setBusqueda] = useState("");
  const [marcaFiltro, setMarcaFiltro] = useState("");
  const [añoFiltro, setAñoFiltro] = useState("");

  // Obtener marcas y años únicos
  const marcasUnicas = [...new Set(vehiculos.map((v) => v.marca))];
  const añosUnicos = [...new Set(vehiculos.map((v) => v.año))].sort(
    (a, b) => b - a
  );

  const abrirModal = (vehiculo) => {
    setVehiculoSeleccionado(vehiculo);
  };

  const cerrarModal = () => {
    setVehiculoSeleccionado(null);
  };

  // Filtrado
  const vehiculosFiltrados = vehiculos.filter((v) => {
    const coincideBusqueda =
      `${v.marca} ${v.modelo} ${v.año}`
        .toLowerCase()
        .includes(busqueda.toLowerCase());

    const coincideMarca = marcaFiltro ? v.marca === marcaFiltro : true;
    const coincideAño = añoFiltro ? String(v.año) === añoFiltro : true;

    return coincideBusqueda && coincideMarca && coincideAño;
  });

  return (
    <div>
      <h2>Catálogo de Vehículos</h2>

      {/* Barra de búsqueda y filtros */}
      <div className="row mb-4">
        <div className="col-md-4">
          <input
            type="text"
            className="form-control"
            placeholder="Buscar por marca, modelo o año..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />
        </div>
        <div className="col-md-3">
          <select
            className="form-select"
            value={marcaFiltro}
            onChange={(e) => setMarcaFiltro(e.target.value)}
          >
            <option value="">Todas las marcas</option>
            {marcasUnicas.map((marca, i) => (
              <option key={i} value={marca}>
                {marca}
              </option>
            ))}
          </select>
        </div>
        <div className="col-md-3">
          <select
            className="form-select"
            value={añoFiltro}
            onChange={(e) => setAñoFiltro(e.target.value)}
          >
            <option value="">Todos los años</option>
            {añosUnicos.map((año, i) => (
              <option key={i} value={año}>
                {año}
              </option>
            ))}
          </select>
        </div>
        <div className="col-md-2">
          <button
            className="btn btn-secondary w-100"
            onClick={() => {
              setBusqueda("");
              setMarcaFiltro("");
              setAñoFiltro("");
            }}
          >
            Limpiar filtros
          </button>
        </div>
      </div>

      {/* Lista de vehículos */}
      <div className="row">
        {vehiculosFiltrados.length > 0 ? (
          vehiculosFiltrados.map((vehiculo) => (
            <div key={vehiculo.id} className="col-md-4 mb-3">
              <div className="card h-100">
                <img
                  src={vehiculo.imagen}
                  className="card-img-top"
                  style={{ height: "200px", objectFit: "cover" }}
                  alt={`${vehiculo.marca} ${vehiculo.modelo}`}
                />
                <div className="card-body">
                  <h5 className="card-title">
                    {vehiculo.marca} {vehiculo.modelo} ({vehiculo.año})
                  </h5>
                  <p className="card-text">Precio: ${vehiculo.precio}</p>
                  <p className="card-text">
                    Estado: {vehiculo.estado} - Kilometraje:{" "}
                    {vehiculo.kilometraje} km
                  </p>
                  <p className="card-text">Unidades: {vehiculo.unidades}</p>
                  <button
                    className="btn btn-primary me-2"
                    onClick={() => abrirModal(vehiculo)}
                  >
                    Ver detalles
                  </button>
                  <button
    className="btn btn-success"
    onClick={() => addToCart(vehiculo)}
  >
    Agregar al carrito
  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <p className="text-center">No se encontraron vehículos.</p>
        )}
      </div>

      {/* Modal */}
      {vehiculoSeleccionado && (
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
                <h5 className="modal-title">
                  {vehiculoSeleccionado.marca} {vehiculoSeleccionado.modelo} (
                  {vehiculoSeleccionado.año})
                </h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={cerrarModal}
                ></button>
              </div>
              <div className="modal-body">
                <img
                  src={vehiculoSeleccionado.imagen}
                  className="img-fluid mb-3"
                  alt={`${vehiculoSeleccionado.marca} ${vehiculoSeleccionado.modelo}`}
                />
                <p>
                  <strong>Precio:</strong> ${vehiculoSeleccionado.precio}
                </p>
                <p>
                  <strong>Estado:</strong> {vehiculoSeleccionado.estado}
                </p>
                <p>
                  <strong>Kilometraje:</strong> {vehiculoSeleccionado.kilometraje} km
                </p>
                <p>
                  <strong>Motor:</strong> {vehiculoSeleccionado.motorLts} L
                </p>
                <p>
                  <strong>Velocidad máxima:</strong>{" "}
                  {vehiculoSeleccionado.velocidadMaxima} km/h
                </p>
                <p>
                  <strong>Consumo:</strong> {vehiculoSeleccionado.consumo}
                </p>
                <p>
                  <strong>Torque:</strong> {vehiculoSeleccionado.torque}
                </p>
                <p>
                  <strong>Unidades disponibles:</strong>{" "}
                  {vehiculoSeleccionado.unidades}
                </p>
                <p>
                  <strong>Descripción:</strong> {vehiculoSeleccionado.descripcion}
                </p>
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

export default CatalogoVehiculos;
