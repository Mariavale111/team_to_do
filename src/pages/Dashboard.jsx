// src/pages/Dashboard.jsx
import { useState, useEffect, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import TodoItem from "../components/TodoItem";
import SearchInput from "../components/SearchInput";
import { ArrowRightOnRectangleIcon } from "@heroicons/react/24/solid";
import axios from "axios";

export default function Dashboard() {
  const { user, logout } = useContext(AuthContext);

  const [tareas, setTareas] = useState([]);
  const [input, setInput] = useState("");
  const [busqueda, setBusqueda] = useState("");
  const [filtro, setFiltro] = useState("Todas");

  // Cargar tareas desde JSON Server al iniciar
  useEffect(() => {
    const cargarTareas = async () => {
      try {
        const res = await axios.get("http://localhost:4000/tareas");
        setTareas(res.data);
      } catch (err) {
        console.error("Error al cargar tareas:", err);
      }
    };
    cargarTareas();
  }, []);

  // Agregar tarea nueva
  const agregarTarea = async () => {
    if (!input.trim()) return; // No agregar si está vacío
    const nueva = { text: input.trim(), completed: false, author: user };
    try {
      const res = await axios.post("http://localhost:4000/tareas", nueva);
      setTareas([...tareas, res.data]);
      setInput(""); // Limpiar input
    } catch (err) {
      console.error("Error al agregar tarea:", err);
    }
  };

  // Marcar tarea como completada
  const toggleCompleted = async (id) => {
    const tarea = tareas.find((t) => t.id === id);
    try {
      const res = await axios.patch(`http://localhost:4000/tareas/${id}`, {
        completed: !tarea.completed,
      });
      setTareas(tareas.map((t) => (t.id === id ? res.data : t)));
    } catch (err) {
      console.error("Error al actualizar tarea:", err);
    }
  };

  // Eliminar tarea
  const eliminarTarea = async (id) => {
    try {
      await axios.delete(`http://localhost:4000/tareas/${id}`);
      setTareas(tareas.filter((t) => t.id !== id));
    } catch (err) {
      console.error("Error al eliminar tarea:", err);
    }
  };

  // Editar tarea
  const editarTarea = async (id, nuevoTexto) => {
    try {
      const res = await axios.patch(`http://localhost:4000/tareas/${id}`, {
        text: nuevoTexto,
      });
      setTareas(tareas.map((t) => (t.id === id ? res.data : t)));
    } catch (err) {
      console.error("Error al editar tarea:", err);
    }
  };

  // Filtrado y búsqueda
  const tareasFiltradas = tareas.filter((t) => {
    const textoCoincide =
      t.text.toLowerCase().includes(busqueda.toLowerCase()) ||
      t.author.toLowerCase().includes(busqueda.toLowerCase());
    const estadoCoincide =
      filtro === "Todas" ||
      (filtro === "Completadas" && t.completed) ||
      (filtro === "Pendientes" && !t.completed);
    return textoCoincide && estadoCoincide;
  });

  return (
    <div className="min-h-screen flex justify-center items-center bg-purple-100 p-6">
      <div className="bg-white p-8 rounded-3xl shadow-2xl w-full max-w-lg">
        {/* Header */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold text-gray-800">
            🌸 Hola, <span className="text-purple-500">{user}</span>
          </h2>
          <button
            onClick={logout}
            className="flex items-center gap-2 text-purple-400 hover:text-purple-600 transition bg-purple-50 px-3 py-1 rounded-full shadow hover:shadow-md"
          >
            <ArrowRightOnRectangleIcon className="h-5 w-5" />
            Cerrar sesión
          </button>
        </div>

        {/* Búsqueda */}
        <SearchInput onSearch={setBusqueda} />

        {/* Filtros */}
        <div className="flex gap-3 mb-6">
          {["Todas", "Completadas", "Pendientes"].map((f) => (
            <button
              key={f}
              onClick={() => setFiltro(f)}
              className={`px-4 py-1 rounded-full shadow ${
                filtro === f
                  ? "bg-purple-400 text-white"
                  : "bg-purple-50 text-purple-600"
              } hover:scale-105 transition`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Nueva tarea */}
        <div className="flex w-full gap-3 mb-6">
          <input
            type="text"
            placeholder="Escribe una tarea..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") agregarTarea();
            }}
            className="flex-1 border rounded-xl p-3 outline-none focus:ring-2 focus:ring-purple-300"
          />
          <button
            onClick={agregarTarea}
            className="bg-gradient-to-r from-purple-400 to-purple-500 text-white px-4 py-2 rounded-xl shadow hover:scale-105 transition"
          >
            Añadir
          </button>
        </div>

        {/* Lista de tareas */}
        <div className="flex flex-col items-center gap-3">
          {tareasFiltradas.length > 0 ? (
            tareasFiltradas.map((t) => (
              <TodoItem
                key={t.id}
                tarea={t}
                toggleCompleted={toggleCompleted}
                eliminarTarea={eliminarTarea}
                editarTarea={editarTarea}
              />
            ))

            
          ) : (
            <p className="text-gray-500 text-center">
              {tareas.length === 0 ? "No hay tareas aún." : "No se encontraron tareas."}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
