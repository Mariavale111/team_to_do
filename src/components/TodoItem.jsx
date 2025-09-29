import { useState } from "react";
import { TrashIcon, PencilIcon, CheckIcon } from "@heroicons/react/24/solid";

// Componente de cada tarea individual
export default function TodoItem({ tarea, toggleCompleted, eliminarTarea, editarTarea }) {
  // Estado local para saber si estamos editando la tarea
  const [editando, setEditando] = useState(false);
  // Guardamos el texto temporal mientras se edita
  const [nuevoTexto, setNuevoTexto] = useState(tarea.text);

  // Función para guardar la edición
  const guardarEdicion = () => {
    if (nuevoTexto.trim()) { // Verificamos que no esté vacío
      editarTarea(tarea.id, nuevoTexto); // Llamamos a la función que edita la tarea en el listado
      setEditando(false); // Salimos del modo edición
    }
  };

  // Determinar color de fondo según el autor
  const bgAutor =
    tarea.author === "Catalina" ? "bg-purple-100" : "bg-purple-200";

  return (
    <div
      className={`flex justify-between items-center ${bgAutor} border border-purple-200 rounded-xl p-3 shadow-sm hover:shadow-md transition`}
    >
      {/* Sección principal con texto y autor */}
      <div className="flex flex-col flex-1">
        {editando ? (
          // Si está en edición, mostramos input
          <input
            type="text"
            value={nuevoTexto} // Valor actual del input
            onChange={(e) => setNuevoTexto(e.target.value)} // Actualizamos texto
            onBlur={guardarEdicion} // Guardar al perder foco
            className="flex-1 border rounded-xl p-2 outline-none focus:ring-2 focus:ring-purple-300"
            autoFocus // Que se enfoque automáticamente al editar
          />
        ) : (
          // Si no está en edición, mostramos el texto
          <span
            onClick={() => toggleCompleted(tarea.id)} // Al hacer click, se marca/desmarca completada
            className={`cursor-pointer ${
              tarea.completed ? "line-through text-gray-400" : "text-gray-800"
            }`}
          >
            {tarea.text}
          </span>
        )}
        {/* Indicador de autor */}
        <span className="text-xs mt-1 text-purple-500 font-semibold">
          Autor: {tarea.author}
        </span>
      </div>

      {/* Botones de editar y eliminar */}
      <div className="flex gap-2 ml-4">
        {editando ? (
          // Botón de guardar edición
          <button
            onClick={guardarEdicion}
            className="text-green-500 hover:text-green-700"
          >
            <CheckIcon className="h-5 w-5" />
          </button>
        ) : (
          // Botón de editar
          <button
            onClick={() => setEditando(true)}
            className="text-purple-400 hover:text-purple-600"
          >
            <PencilIcon className="h-5 w-5" />
          </button>
        )}
        {/* Botón de eliminar */}
        <button
          onClick={() => eliminarTarea(tarea.id)}
          className="text-red-400 hover:text-red-600"
        >
          <TrashIcon className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}
