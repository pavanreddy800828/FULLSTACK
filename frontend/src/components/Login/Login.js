import { useState } from "react";
import { API, setAuthToken } from "../../api";
import { useNavigate } from "react-router-dom";
// import "../Register/form.css";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await API.post("/auth/login", { email, password });
      localStorage.setItem("token", res.data.token);
      setAuthToken(res.data.token);
      navigate("/home");
    } catch (err) {
      alert("Invalid credentials");
    }
  };

  return (
    <div className="formContainer">
      <div className="login-container formSubContainer">
      <h2 className="formTitle">Login</h2>

      <input
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email"
        className="userInput"
      />

      <input
        type="password"
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Password"
        className="userInput"
      />

      <button onClick={handleLogin} className="formBtn">Login</button>

      {/* 🔽 Sign Up Option */}
      <p>
        Don't have an account?{" "}
        <span className="signup-link changeFormBtn" onClick={() => navigate("/register")} >
          Sign Up
        </span>
      </p>
    </div>
    </div>
  );
}