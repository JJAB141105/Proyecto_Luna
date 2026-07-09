import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { post } from "../../config/api";
import "./Register.css";

const Register = () => {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [lastname, setLastname] = useState("");
  const [ci, setCi] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [errorMensaje, setErrorMensaje] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMensaje("");

    if (!agreeTerms) {
      setErrorMensaje(
        "Debes aceptar los Términos de Servicio y Política de Privacidad.",
      );
      return;
    }

    setLoading(true);

    try {
      await post("register", {
        nombres: name,
        apellidos: lastname,
        cedula: ci,
        telefono: phone,
        direccion: address,
        email,
        password,
      });

      navigate("/login", { replace: true });
    } catch (error) {
      setErrorMensaje(error.message || "Error de conexión con el servidor.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-container">
      <div className="register-left-panel">
        <div className="register-brand">
          <span className="material-symbols-outlined register-brand-icon">
            precision_manufacturing
          </span>
          <span className="register-brand-name">AutoPart Pro</span>
        </div>
        <div className="register-tagline">
          <h2 className="register-tagline-title">Abastecimiento Confiable.</h2>
          <p className="register-tagline-text">
            Únete a la red preferida por mecánicos y expertos que buscan
            repuestos de calidad con precisión incomparable.
          </p>
        </div>
        <div className="register-bg-overlay" />
        <div className="register-bg-image" />
      </div>

      <main className="register-right-panel">
        <div className="register-header">
          <h2 className="register-title">Crear Cuenta</h2>
          <p className="register-subtitle">
            Ingresa tus datos para acceder al abastecimiento de grado profesional.
          </p>
        </div>

        {errorMensaje && <div className="register-error">{errorMensaje}</div>}

        <form className="register-form" onSubmit={handleSubmit}>
          <div className="register-row">
            <div className="form-group">
              <label className="form-label" htmlFor="reg-name">
                Nombres
              </label>
              <div className="input-wrapper">
                <div className="input-icon-container">
                  <span className="material-symbols-outlined icon-size">
                    person
                  </span>
                </div>
                <input
                  className="form-input"
                  id="reg-name"
                  name="name"
                  placeholder="María Alejandra"
                  required
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  disabled={loading}
                />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="reg-lastname">
                Apellidos
              </label>
              <div className="input-wrapper">
                <div className="input-icon-container">
                  <span className="material-symbols-outlined icon-size">
                    person
                  </span>
                </div>
                <input
                  className="form-input"
                  id="reg-lastname"
                  name="lastname"
                  placeholder="Pérez Gómez"
                  required
                  type="text"
                  value={lastname}
                  onChange={(e) => setLastname(e.target.value)}
                  disabled={loading}
                />
              </div>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="reg-email">
              Dirección de Correo Electrónico
            </label>
            <div className="input-wrapper">
              <div className="input-icon-container">
                <span className="material-symbols-outlined icon-size">
                  mail
                </span>
              </div>
              <input
                className="form-input"
                id="reg-email"
                name="email"
                placeholder="María@gmail.com"
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={loading}
              />
            </div>
          </div>

          <div className="register-row">
            <div className="form-group">
              <label className="form-label" htmlFor="reg-phone">
                Número de Teléfono
              </label>
              <div className="input-wrapper">
                <div className="input-icon-container">
                  <span className="material-symbols-outlined icon-size">
                    call
                  </span>
                </div>
                <input
                  className="form-input"
                  id="reg-phone"
                  name="phone"
                  placeholder="+58 (412) 123-4567"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  disabled={loading}
                />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="reg-ci">
                Cédula
              </label>
              <div className="input-wrapper">
                <div className="input-icon-container">
                  <span className="material-symbols-outlined icon-size">
                    badge
                  </span>
                </div>
                <input
                  className="form-input"
                  id="reg-ci"
                  name="ci"
                  placeholder="V-12345678"
                  type="text"
                  value={ci}
                  onChange={(e) => setCi(e.target.value)}
                  disabled={loading}
                />
              </div>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="reg-address">
              Dirección
            </label>
            <div className="input-wrapper">
              <div className="input-icon-container">
                <span className="material-symbols-outlined icon-size">
                  home
                </span>
              </div>
              <input
                className="form-input"
                id="reg-address"
                name="address"
                placeholder="Aragua, Maracay, Calle 123, Casa 45"
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                disabled={loading}
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="reg-password">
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
                id="reg-password"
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

          <div className="register-terms">
            <input
              className="form-checkbox"
              id="reg-terms"
              name="terms"
              required
              type="checkbox"
              checked={agreeTerms}
              onChange={(e) => setAgreeTerms(e.target.checked)}
              disabled={loading}
            />
            <label className="checkbox-label" htmlFor="reg-terms">
              Estoy de acuerdo con los{" "}
              <Link className="register-link" to="/terminos" target="_blank">
                Términos de Servicio
              </Link>{" "}
              y la{" "}
              <Link className="register-link" to="/privacidad" target="_blank">
                Política de Privacidad
              </Link>
              .
            </label>
          </div>

          <button className="submit-btn" type="submit" disabled={loading || !agreeTerms}>
            {loading ? (
              <>
                <span className="material-symbols-outlined submit-spinner">sync</span>
                Creando cuenta...
              </>
            ) : (
              "Crear Cuenta"
            )}
          </button>
        </form>

        <div className="register-footer">
          <p className="footer-text">
            ¿Ya tienes una cuenta?{" "}
            <Link className="login-link" to="/login">
              Inicia sesión aquí
            </Link>
          </p>
        </div>
      </main>
    </div>
  );
};

export default Register;
