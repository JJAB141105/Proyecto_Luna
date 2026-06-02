import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Login.css";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMensaje, setErrorMensaje] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMensaje("");

    try {
      const response = await fetch(
        "http://localhost/Proyectos_2025/Proyecto_Lunaaaa/Backend/API/index.php?url=login",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password }),
        },
      );

      const data = await response.json();

      console.log("--- DEBUG LOGIN ---");
      console.log("Estatus:", data.status);
      console.log("Rol recibido:", data.user_type);
      console.log("Mensaje:", data.message);
      console.log("Respuesta completa:", data);

      if (data.status === "success") {
        localStorage.setItem("user_type", data.user_type);
        localStorage.setItem("user_id", data.user_id);
        navigate("/", { replace: true });
      } else {
        setErrorMensaje(data.message);
      }
    } catch (error) {
      console.error("Error al iniciar sesión:", error);
      setErrorMensaje("Error de conexión con el servidor.");
    }
  };

  return (
    <div className="login-container">
      <div className="login-left-panel">
        <div className="login-brand">
          <span className="material-symbols-outlined login-brand-icon">
            precision_manufacturing
          </span>
          <span className="login-brand-name">AutoPart Pro</span>
        </div>
        <div className="login-tagline">
          <h2 className="login-tagline-title">Bienvenido de Vuelta</h2>
          <p className="login-tagline-text">
            Accede a tu panel de repuestos y gestiona tus pedidos con la
            precisión que mereces.
          </p>
        </div>
        <div className="login-bg-overlay" />
        <div className="login-bg-image" />
      </div>

      <main className="login-right-panel">
        <div className="login-header">
          <h2 className="login-title">Iniciar Sesión</h2>
          <p className="login-subtitle">
            Ingresa tus credenciales para continuar.
          </p>
        </div>

        {errorMensaje && <div className="login-error">{errorMensaje}</div>}

        <form className="login-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label" htmlFor="email">
              Correo Electrónico
            </label>
            <div className="input-wrapper">
              <div className="input-icon-container">
                <span className="material-symbols-outlined icon-size">
                  mail
                </span>
              </div>
              <input
                className="form-input"
                id="email"
                name="email"
                placeholder="ejemplo@gmail.com"
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="password">
              Contraseña
            </label>
            <div className="input-wrapper password-wrapper">
              <div className="input-icon-container">
                <span className="material-symbols-outlined icon-size">
                  lock
                </span>
              </div>
              <input
                className="form-input"
                id="password"
                name="password"
                placeholder="••••••••"
                minLength={8}
                maxLength={16}
                required
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <span
                className="material-symbols-outlined password-toggle"
                onMouseDown={() => setShowPassword(true)}
                onMouseUp={() => setShowPassword(false)}
                onMouseLeave={() => setShowPassword(false)}
                onTouchStart={() => setShowPassword(true)}
                onTouchEnd={() => setShowPassword(false)}
              >
                {showPassword ? "visibility" : "visibility_off"}
              </span>
            </div>
          </div>

          <div className="form-options">
            <div className="remember-me-container">
              <input
                className="form-checkbox"
                id="remember-me"
                name="remember-me"
                type="checkbox"
              />
              <label className="checkbox-label" htmlFor="remember-me">
                Recuérdame
              </label>
            </div>
            <div className="forgot-password-container">
              <a className="forgot-password-link" href="#">
                ¿Contraseña Olvidada?
              </a>
            </div>
          </div>

          <button className="submit-btn" type="submit">
            Iniciar Sesión
          </button>
        </form>

        <div className="login-footer">
          <p className="footer-text">
            ¿Aún no tienes una cuenta?{" "}
            <Link className="signup-link" to="/register">
              Regístrate gratis
            </Link>
          </p>
        </div>
      </main>
    </div>
  );
};

export default Login;
