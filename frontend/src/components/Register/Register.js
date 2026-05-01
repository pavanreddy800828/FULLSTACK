import { useState } from "react";
import { API } from "../../api";
import { useNavigate } from "react-router-dom";
import "./form.css";

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(""); // 🔥 NEW
  const navigate = useNavigate();

  const handleRegister = async () => {
    try {
      await API.post("/auth/register", { email, password });
      alert("Registered successfully");
      navigate("/");
    } catch (err) {
      // 🔥 SHOW BACKEND MESSAGE
      setError(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div className="formContainer">
        <div className="register-container formSubContainer">
      <h2 className="formTitle">Sign Up</h2>

      {/* 🔥 ERROR DISPLAY */}
      {error && <p style={{ color: "red" }}>{error}</p>}

      <input
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email" className="userInput"
      />

      <input
        type="password"
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Password" className="userInput"
      />

      <button onClick={handleRegister} className="formBtn">Register</button>

      <p>
        Already have an account?{" "}
        <span onClick={() => navigate("/")} className="changeFormBtn">Login</span>
      </p>
    </div>
    </div>
    
  );
}