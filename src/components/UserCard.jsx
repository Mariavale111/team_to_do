import { useState } from "react";
import { LockClosedIcon } from "@heroicons/react/24/solid";

export default function UserCard({ user, onLogin }) {
  const [passwordInput, setPasswordInput] = useState("");
  const [error, setError] = useState("");

  const handleLogin = () => {
    if (passwordInput === user.password) {
      onLogin(user.nombre);
      setError("");
    } else {
      setError("Contraseña incorrecta");
    }
  };

  return (
    <div className="flex flex-col items-center gap-4">
      <h2 className="text-lg font-semibold text-gray-800">
        Ingresa la contraseña de {user.nombre}
      </h2>

      <div className="relative w-full">
        <input
          type="password"
          placeholder="Contraseña"
          value={passwordInput}
          onChange={(e) => setPasswordInput(e.target.value)}
          className="w-full border rounded-xl p-3 pr-12 outline-none focus:ring-2 focus:ring-purple-300"
        />
        <LockClosedIcon className="absolute right-3 top-3 h-5 w-5 text-purple-400" />
      </div>

      {error && <span className="text-red-500 text-sm">{error}</span>}

      <button
        onClick={handleLogin}
        className="bg-gradient-to-r from-purple-400 to-purple-500 text-white py-2 px-6 rounded-xl shadow hover:scale-105 transition"
      >
        Entrar
      </button>
    </div>
  );
}
