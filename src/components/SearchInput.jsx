import { useState, useEffect } from "react";

export default function SearchInput({ onSearch }) {
  const [query, setQuery] = useState("");

  // Debounce: espera 300ms antes de ejecutar búsqueda
  useEffect(() => {
    const timer = setTimeout(() => onSearch(query), 300);
    return () => clearTimeout(timer);
  }, [query]);

  return (
    <input
      type="text"
      placeholder="Buscar por autor o texto..."
      value={query}
      onChange={(e) => setQuery(e.target.value)}
      className="w-full border rounded-xl p-2 mb-4 outline-none focus:ring-2 focus:ring-purple-300"
    />
  );
}
