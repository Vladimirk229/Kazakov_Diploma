import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../api/authApi";
import "../styles/auth.css";

const ADMIN_ACCESS_CODE = "ADMIN2026";

function AdminLoginPage() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    accessCode: "",
  });

  const [errorMessage, setErrorMessage] = useState("");

  const decodeTokenPayload = (token) => {
    try {
      const payload = token.split(".")[1];
      const decodedPayload = atob(payload);
      return JSON.parse(decodedPayload);
    } catch (error) {
      return null;
    }
  };

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (formData.accessCode !== ADMIN_ACCESS_CODE) {
      setErrorMessage("Invalid admin access code.");
      return;
    }

    try {
      const data = await loginUser({
        email: formData.email,
        password: formData.password,
      });

      const payload = decodeTokenPayload(data.token);

      if (!payload || payload.role !== "admin") {
        setErrorMessage("This account does not have administrator rights.");
        return;
      }

      localStorage.setItem("token", data.token);
      localStorage.setItem("role", "admin");

      setErrorMessage("");
      navigate("/admin");
    } catch (error) {
      setErrorMessage("Failed to login as administrator.");
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-page__card">
        <h1 className="auth-page__title">Admin login</h1>

        <form className="auth-page__form" onSubmit={handleSubmit}>
          <input
            type="email"
            name="email"
            placeholder="Admin email"
            value={formData.email}
            onChange={handleChange}
            className="auth-page__input"
          />

          <input
            type="password"
            name="password"
            placeholder="Admin password"
            value={formData.password}
            onChange={handleChange}
            className="auth-page__input"
          />

          <input
            type="text"
            name="accessCode"
            placeholder="Special access code"
            value={formData.accessCode}
            onChange={handleChange}
            className="auth-page__input"
          />

          <button type="submit" className="auth-page__button">
            Sign in as admin
          </button>
        </form>

        {errorMessage && <p className="auth-page__error">{errorMessage}</p>}
      </div>
    </div>
  );
}

export default AdminLoginPage;