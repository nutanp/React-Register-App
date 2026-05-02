import "./App.css";
import { useState } from "react";
import Login from "./pages/Auth/Login";
import Register from "./pages/Auth/Register";

function App() {
  const [currentPage, setCurrentPage] = useState("login");
  return (
    <div className="app-layout">
      {currentPage === "login" ? <Login /> : <Register />}
    </div>
  );
}

export default App;
