import { useEffect, useState } from "react";
import Users from "./components/Users"; // Importamos el nuevo componente

function App() {
  const [usuarios, setUsuarios] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const obtenerUsuarios = async () => {
      try {
        const respuesta = await fetch(
          "https://jsonplaceholder.typicode.com/users",
        );
        if (!respuesta.ok) {
          throw new Error("No se pudo obtener la información");
        }
        const datos = await respuesta.json();
        setUsuarios(datos);
      } catch (err) {
        setError(err.message);
      } finally {
        setCargando(false);
      }
    };
    obtenerUsuarios();
  }, []);

  // Función para actualizar un usuario específico en la lista local
  const handleEditarUsuario = (id, nuevosDatos) => {
    setUsuarios((usuariosAnteriores) =>
      usuariosAnteriores.map((u) =>
        u.id === id ? { ...u, ...nuevosDatos } : u,
      ),
    );
  };

  return (
  <div style={{ padding: "20px", fontFamily: "Arial" }}>
    <h1>Consumo de API con Fetch en React</h1>
    {cargando && <p>Cargando usuarios...</p>}
    {error && <p style={{ color: "red" }}>Error: {error}</p>}
    
    {!cargando && !error && (
      <ul>
        {usuarios.map((usuario) => {
          const datosFiltrados = Object.values(usuario).filter(
            (valor) => typeof valor !== "object"
          );
          return (
            <li key={usuario.id} style={{ marginBottom: "8px" }}>
              {datosFiltrados.join(" - ")}
            </li>
          );
        })}
      </ul>
    )}
  </div>
);
}

export default App;
