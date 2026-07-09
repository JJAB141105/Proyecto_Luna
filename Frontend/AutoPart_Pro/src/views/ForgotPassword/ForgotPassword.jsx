import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { post } from "../../config/api";
import "./ForgotPassword.css";

const ForgotPassword = () => {
  const [step, setStep] = useState(1);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const [identifier, setIdentifier] = useState("");
  const [userData, setUserData] = useState(null);
  const [channel, setChannel] = useState(null);
  const [code, setCode] = useState("");
  const [resetToken, setResetToken] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showNewPw, setShowNewPw] = useState(false);
  const [showConfirmPw, setShowConfirmPw] = useState(false);
  const [countdown, setCountdown] = useState(900);
  const [codeExpired, setCodeExpired] = useState(false);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  };

  useEffect(() => {
    if (step !== 3) return;
    if (countdown <= 0) {
      setCodeExpired(true);
      return;
    }
    const timer = setInterval(() => {
      setCountdown((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [step, countdown]);

  const handleRequestReset = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await post("request_reset", { identifier });
      setUserData(res.data);
      setStep(2);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSendCode = async (selectedChannel) => {
    setError("");
    setLoading(true);
    setChannel(selectedChannel);
    try {
      await post("send_reset_code", { user_id: userData.user_id, channel: selectedChannel });
      setCountdown(900);
      setCodeExpired(false);
      setCode("");
      setStep(3);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleResendCode = async () => {
    setCodeExpired(false);
    setCountdown(900);
    setCode("");
    setError("");
    setLoading(true);
    try {
      await post("send_reset_code", { user_id: userData.user_id, channel });
      setStep(3);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyCode = async (e) => {
    e.preventDefault();
    setError("");
    if (code.length !== 6) {
      setError("El código debe tener 6 dígitos.");
      return;
    }
    setLoading(true);
    try {
      const res = await post("verify_reset_code", { user_id: userData.user_id, code });
      setResetToken(res.data.reset_token);
      setStep(4);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    setError("");
    if (newPassword.length < 6) {
      setError("La contraseña debe tener al menos 6 caracteres.");
      return;
    }
    if (newPassword !== confirmPassword) {
      setError("Las contraseñas no coinciden.");
      return;
    }
    setLoading(true);
    try {
      await post("reset_password", {
        user_id: userData.user_id,
        reset_token: resetToken,
        new_password: newPassword,
      });
      setStep(5);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="forgot-page">
      <div className="forgot-card">
        {step !== 5 && (
          <div className="forgot-header">
            <span className="material-symbols-outlined forgot-lock-icon">lock_reset</span>
            <h1 className="forgot-title">
              {step === 1 && "¿Olvidaste tu Contraseña?"}
              {step === 2 && "Elige el Canal de Verificación"}
              {step === 3 && "Ingresa el Código de Verificación"}
              {step === 4 && "Nueva Contraseña"}
            </h1>
            <p className="forgot-subtitle">
              {step === 1 && "Ingresa tu correo electrónico o cédula para buscar tu cuenta."}
              {step === 2 && "Selecciona cómo deseas recibir el código de recuperación."}
              {step === 3 && `Ingresa el código de 6 dígitos enviado a tu ${channel === "email" ? "correo electrónico" : "teléfono"}.`}
              {step === 4 && "Ingresa tu nueva contraseña y confírmala."}
            </p>
          </div>
        )}

        {error && <div className="forgot-error">{error}</div>}

        {step === 1 && (
          <form className="forgot-form" onSubmit={handleRequestReset}>
            <div className="forgot-field">
              <label className="forgot-label">Correo Electrónico o Cédula</label>
              <div className="forgot-input-wrapper">
                <span className="material-symbols-outlined forgot-input-icon">search</span>
                <input
                  className="forgot-input"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  placeholder="ejemplo@gmail.com o V-12345678"
                  required
                  disabled={loading}
                />
              </div>
            </div>
            <button className="forgot-btn" type="submit" disabled={loading}>
              {loading ? "Buscando cuenta..." : "Buscar Cuenta"}
            </button>
          </form>
        )}

        {step === 2 && (
          <div className="forgot-channels">
            {userData?.has_email && (
              <button className="forgot-channel-btn" onClick={() => handleSendCode("email")} disabled={loading}>
                <span className="material-symbols-outlined forgot-channel-icon">mail</span>
                <div className="forgot-channel-text">
                  <span className="forgot-channel-label">Correo Electrónico</span>
                  <span className="forgot-channel-value">{userData.email}</span>
                </div>
                <span className="material-symbols-outlined forgot-channel-arrow">chevron_right</span>
              </button>
            )}
            {userData?.has_phone && (
              <button className="forgot-channel-btn" onClick={() => handleSendCode("phone")} disabled={loading}>
                <span className="material-symbols-outlined forgot-channel-icon">phone_android</span>
                <div className="forgot-channel-text">
                  <span className="forgot-channel-label">Teléfono Móvil</span>
                  <span className="forgot-channel-value">{userData.phone}</span>
                </div>
                <span className="material-symbols-outlined forgot-channel-arrow">chevron_right</span>
              </button>
            )}
            <button className="forgot-btn-back" type="button" onClick={() => { setStep(1); setError(""); setIdentifier(""); }}>Volver a buscar cuenta</button>
          </div>
        )}

        {step === 3 && (
          <form className="forgot-form" onSubmit={handleVerifyCode}>
            <div className="forgot-field">
              <label className="forgot-label">Código de Verificación</label>
              <div className="forgot-code-row">
                <div className="forgot-input-wrapper forgot-code-wrapper">
                  <span className="material-symbols-outlined forgot-input-icon">pin</span>
                  <input
                    className="forgot-input forgot-code-input"
                    value={code}
                    onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
                    placeholder="000000"
                    maxLength={6}
                    inputMode="numeric"
                    required
                    disabled={loading || codeExpired}
                  />
                </div>
                <div className="forgot-timer">
                  <span className="material-symbols-outlined forgot-timer-icon">timer</span>
                  <span className={`forgot-timer-value ${countdown <= 120 ? "forgot-timer-value--warning" : ""}`}>
                    {formatTime(countdown)}
                  </span>
                </div>
              </div>
              {codeExpired ? (
                <span className="forgot-hint forgot-hint--error">El código ha expirado. Solicita uno nuevo.</span>
              ) : (
                <span className="forgot-hint">El código tiene una validez de 15 minutos.</span>
              )}
            </div>
            {codeExpired ? (
              <button className="forgot-btn" type="button" onClick={handleResendCode} disabled={loading}>
                {loading ? "Reenviando..." : "Reenviar Código"}
              </button>
            ) : (
              <button className="forgot-btn" type="submit" disabled={loading || codeExpired}>
                {loading ? "Verificando..." : "Verificar Código"}
              </button>
            )}
            <button className="forgot-btn-back" type="button" onClick={() => { setStep(2); setCode(""); setError(""); setCountdown(900); setCodeExpired(false); }} disabled={loading}>
              Volver a elegir canal
            </button>
          </form>
        )}

        {step === 4 && (
          <form className="forgot-form" onSubmit={handleResetPassword}>
            <div className="forgot-field">
              <label className="forgot-label">Nueva Contraseña</label>
              <div className="forgot-input-wrapper">
                <span className="material-symbols-outlined forgot-input-icon">lock</span>
                <input
                  className="forgot-input"
                  type={showNewPw ? "text" : "password"}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Mínimo 6 caracteres"
                  minLength={6}
                  required
                  disabled={loading}
                />
                <span
                  className="material-symbols-outlined forgot-password-toggle"
                  onMouseDown={() => setShowNewPw(true)}
                  onMouseUp={() => setShowNewPw(false)}
                  onMouseLeave={() => setShowNewPw(false)}
                  onTouchStart={() => setShowNewPw(true)}
                  onTouchEnd={() => setShowNewPw(false)}
                >
                  {showNewPw ? "visibility" : "visibility_off"}
                </span>
              </div>
            </div>
            <div className="forgot-field">
              <label className="forgot-label">Confirmar Nueva Contraseña</label>
              <div className="forgot-input-wrapper">
                <span className="material-symbols-outlined forgot-input-icon">lock</span>
                <input
                  className="forgot-input"
                  type={showConfirmPw ? "text" : "password"}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Repite la contraseña"
                  minLength={6}
                  required
                  disabled={loading}
                />
                <span
                  className="material-symbols-outlined forgot-password-toggle"
                  onMouseDown={() => setShowConfirmPw(true)}
                  onMouseUp={() => setShowConfirmPw(false)}
                  onMouseLeave={() => setShowConfirmPw(false)}
                  onTouchStart={() => setShowConfirmPw(true)}
                  onTouchEnd={() => setShowConfirmPw(false)}
                >
                  {showConfirmPw ? "visibility" : "visibility_off"}
                </span>
              </div>
            </div>
            <button className="forgot-btn" type="submit" disabled={loading}>
              {loading ? "Restableciendo..." : "Restablecer Contraseña"}
            </button>
            <button className="forgot-btn-back" type="button" onClick={() => { setStep(3); setNewPassword(""); setConfirmPassword(""); setError(""); }} disabled={loading}>
              Volver al código de verificación
            </button>
          </form>
        )}

        {step === 5 && (
          <div className="forgot-success">
            <span className="material-symbols-outlined forgot-success-icon">check_circle</span>
            <h2 className="forgot-success-title">Contraseña Restablecida</h2>
            <p className="forgot-success-text">
              Tu contraseña ha sido actualizada correctamente. Ahora puedes iniciar sesión con tu nueva contraseña.
            </p>
            <Link className="forgot-btn" to="/login">Iniciar Sesión</Link>
          </div>
        )}

        {step < 5 && (
          <div className="forgot-steps">
            {[1, 2, 3, 4].map((s) => (
              <div key={s} className={`forgot-step-dot ${step === s ? "forgot-step-dot--active" : ""} ${step > s ? "forgot-step-dot--done" : ""}`} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ForgotPassword;
