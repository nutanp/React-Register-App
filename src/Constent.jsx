import "./App.css";
import { useState } from "react";
import Login from "./pages/Auth/Login";
import Register from "./pages/Auth/Register";

function Content(props) {
  return (
    <div className="app-layout">
      {props.currentPage === "login" ? <Login /> : <Register />}
    </div>
  );
}

export default Content;
