import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(email, password);
    localStorage.setItem("login", true);
    setEmail("");
    setPassword("");
    navigate("/posts");
  };
  return (
    <form onSubmit={handleSubmit} className="login">
      <input
        type="email"
        onChange={(e) => setEmail(e.target.value)}
        value={email}
        name="email"
      />
      <input
        type="password"
        onChange={(e) => setPassword(e.target.value)}
        value={password}
        name="password"
      />
      <button type="submit">LOGIN</button>
    </form>
  );
};

export default Login;
