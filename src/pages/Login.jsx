import { useState, useContext } from "react";
import { UserCircleIcon } from "@heroicons/react/24/solid";
import { AuthContext } from "../context/AuthContext";
import UserCard from "../components/UserCard";

export default function Login() {
  const { login } = useContext(AuthContext);
  const [usuarioSeleccionado, setUsuarioSeleccionado] = useState(null);

  const users = [
    { nombre: "Catalina", password: "1234" },
    { nombre: "Valentina", password: "5678" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 to-purple-200 flex items-center justify-center p-6">
      <div className="bg-white p-8 rounded-3xl shadow-2xl w-full max-w-sm text-center">
        <UserCircleIcon className="h-16 w-16 text-purple-400 mx-auto mb-4" />
        <h1 className="text-2xl font-bold text-gray-800 mb-6">Bienvenida ✨</h1>

        {!usuarioSeleccionado ? (
          <div className="flex flex-col gap-3">
            {users.map((u) => (
              <button
                key={u.nombre}
                onClick={() => setUsuarioSeleccionado(u)}
                className="bg-gradient-to-r from-purple-400 to-purple-500 text-white py-2 px-4 rounded-xl shadow hover:scale-105 transition"
              >
                {u.nombre}
              </button>
            ))}
          </div>
        ) : (
          <UserCard user={usuarioSeleccionado} onLogin={(nombre) => login(nombre)} />
        )}

        {usuarioSeleccionado && (
          <button
            onClick={() => setUsuarioSeleccionado(null)}
            className="text-purple-500 hover:text-purple-700 mt-2"
          >
            Volver
          </button>
        )}
      </div>
    </div>
  );
}
