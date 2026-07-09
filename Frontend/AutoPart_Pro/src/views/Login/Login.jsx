import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { post, saveLoginData } from "../../config/api";
import { DASHBOARD_PATHS } from "../../components/ProtectedRoute/ProtectedRoute";
import "./Login.css";

const Login = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const userType = localStorage.getItem("user_type");
    const userId = localStorage.getItem("user_id");
    const accessToken = localStorage.getItem("access_token");
    if (userType && userId && accessToken) {
      const destination = DASHBOARD_PATHS[userType] || "/";
      navigate(destination, { replace: true });
    }
  }, []);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [errorMensaje, setErrorMensaje] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMensaje("");
    setLoading(true);

    try {
      const res = await post("login", { email, password, remember_me: rememberMe });
      const d = res.data;

      saveLoginData(d, rememberMe);
      const destination = DASHBOARD_PATHS[d.user_type] || "/";
      navigate(destination, { replace: true });
    } catch (error) {
      setErrorMensaje(error.message || "Error de conexión con el servidor.");
    } finally {
      setLoading(false);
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
                disabled={loading}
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
                disabled={loading}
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
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
              />
              <label className="checkbox-label" htmlFor="remember-me">
                Recuérdame
              </label>
            </div>
            <div className="forgot-password-container">
              <Link className="forgot-password-link" to="/recuperar">
                ¿Contraseña Olvidada?
              </Link>
            </div>
          </div>

          <button className="submit-btn" type="submit" disabled={loading}>
            {loading ? (
              <>
                <span className="material-symbols-outlined submit-spinner">sync</span>
                Iniciando sesión...
              </>
            ) : (
              "Iniciar Sesión"
            )}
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
