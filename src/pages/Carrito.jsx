import React from "react";
import { useCart } from "../context/CartContext";

function Carrito() {
  const { cart, removeFromCart, clearCart } = useCart();

  // Calcula el total de todos los items
  const total = cart.reduce((sum, item) => sum + item.precio, 0);

  return (
    <div className="container py-5">
      <h2 className="mb-4">🛒 Mi Carrito</h2>

      {cart.length === 0 ? (
        <p className="text-muted">No hay productos en el carrito.</p>
      ) : (
        <>
          <div className="row">
            {cart.map((item, index) => (
              <div key={index} className="col-md-4 mb-3">
                <div className="card h-100">
                  <img
                    src={item.imagen}
                    alt={item.nombre || `${item.marca} ${item.modelo}`}
                    className="card-img-top"
                    style={{ height: "200px", objectFit: "cover" }}
                  />
                  <div className="card-body">
                    <h5 className="card-title">
                      {item.nombre ? item.nombre : `${item.marca} ${item.modelo}`}
                    </h5>
                    <p className="card-text">Precio: ${item.precio}</p>
                    {item.unidades && (
                      <p className="card-text">Unidades: {item.unidades}</p>
                    )}
                    <button
                      className="btn btn-danger"
                      onClick={() => removeFromCart(index)}
                    >
                      Eliminar
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 d-flex justify-content-between align-items-center">
            <h4>Total: ${total}</h4>
            <button className="btn btn-secondary" onClick={clearCart}>
              Vaciar carrito
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default Carrito;
