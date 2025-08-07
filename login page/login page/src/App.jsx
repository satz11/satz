import React, { useState } from "react";
import "./App.css";

function App() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if (username && password) {
      alert(`Logged in as: ${username}`);
    } else {
      alert("Please enter both username and password.");
    }
  };

  return (
    <div className="login-container">
      <h2>Login</h2>
      <p>Please enter your Login and your Password</p>

      <input
        type="text"
        placeholder="Username or E-mail"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        className="input-box"
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="input-box"
      />

      <button onClick={handleLogin}>Login</button>
    </div>
  );
}

export default App;
