import React, { useState } from "react";
import "./Auth.css";

function Login() {
  // Define relevant state variables for login form
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // const handleChangeEmail = (e) => {
  //   setEmail(e.target.value);
  // };
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Login Attempt:", { email, password });
    alert("Login successful!");
    // Implement logic to print it on console and success on alert
  };

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h2>Login</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
          <button>submit</button>
        </form>
      </div>
    </div>
  );
}

export default Login;
