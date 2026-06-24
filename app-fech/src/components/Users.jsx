import { useState } from "react";

function Users({ listaUsuarios, onEditar }) {
  // Estado local para saber qué usuario se está editando en el momento
  const [editandoId, setEditandoId] = useState(null);
  const [nuevoNombre, setNuevoNombre] = useState("");

  const activarEdicion = (usuario) => {
    setEditandoId(usuario.id);
    setNuevoNombre(usuario.name);
  };

  const guardarCambios = (id) => {
    // Llamamos a la función que llegó por props desde App.jsx
    onEditar(id, { name: nuevoNombre });
    setEditandoId(null); // Cerramos el modo edición
  };

  return (
    <ul>
      {listaUsuarios.map((usuario) => (
        <li key={usuario.id} style={{ marginBottom: "10px" }}>
          {editandoId === usuario.id ? (
            // Formulario en línea si se está editando este usuario
            <>
              <input
                type="text"
                value={nuevoNombre}
                onChange={(e) => setNuevoNombre(e.target.value)}
              />
              <button onClick={() => guardarCambios(usuario.id)} style={{ marginLeft: "5px" }}>
                Guardar
              </button>
              <button onClick={() => setEditandoId(null)} style={{ marginLeft: "5px" }}>
                Cancelar
              </button>
            </>
          ) : (
            // Vista normal del usuario
            <>
              <strong>{usuario.name}</strong> - {usuario.email}
              <button onClick={() => activarEdicion(usuario)} style={{ marginLeft: "10px" }}>
                Editar nombre
              </button>
            </>
          )}
        </li>
      ))}
    </ul>
  );
}

export default Users;