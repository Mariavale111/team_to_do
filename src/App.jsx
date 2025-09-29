import { useContext } from "react";
import { AuthContext } from "./context/AuthContext";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import { ToastContainer } from "react-toastify";

export default function App() {
  const { user } = useContext(AuthContext);

  return (
    <>
      {/* Contenedor principal */}
      {user ? <Dashboard /> : <Login />}
      <ToastContainer position="top-right" autoClose={2000} />
    </>
  );
}
