import React, { useState } from 'react';
import './Login.css';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMensaje, setErrorMensaje] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMensaje('');

    try {
      const formData = new FormData();
      formData.append('email', email);
      formData.append('password', password);

      const response = await fetch('http://localhost/Proyectos_2025/Proyecto_Lunaaaa/API/General/Login.php', {
        method: 'POST',
        body: formData
      });

      const data = await response.json();

      if (data.status === 'success') {
        alert(`Bienvenido. Rol: ${data.role}`);
        window.location.href = data.redirect; 
      } else {
        setErrorMensaje(data.message);
      }
    } catch (error) {
      console.error('Error al iniciar sesión:', error);
      setErrorMensaje('Error de conexión con el servidor.');
    }
  };

  return (
    <div className="login-container">
      <div 
        className="login-bg-image" 
        data-alt="abstract close up of a sleek modern luxury car interior with smooth metallic curves and soft diffuse ambient lighting" 
        style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAH8oCH76EZZ4VqQA2F10zcscUke3nWgP6HKI5mvdrfc-FothfTwL5RSKW6Pj0wss0iN2MGf0e6tBQsEfpP1V0bDnC1xHu5VyOnj0-HXzPScmRz9AR-6k-F-GiXmi-JbWBxO3efEVRRmUQrVvqmJYZaTE98UFIPSZRqMPmymNv0IEMl9t0jfNyd3wioxInlGHn_grlWP1Bqh77UX_BIyIkEducMOPKYuPB8mL_8GVAzXpB5XSHUqD9e30mVE1iL49WL9E83b39S8rI')" }}
      />
      <div className="login-bg-overlay" />
      
      <div className="login-card-wrapper">
        <div className="brand-header">
          <h1 className="brand-title">
            <span className="material-symbols-outlined brand-icon" style={{ fontVariationSettings: "'FILL' 1" }}>
              precision_manufacturing
            </span>
            AutoPart Pro
          </h1>
        </div>
        
        <div className="login-card">
          <div className="card-header">
            <h2 className="card-title">Bienvenido</h2>
            <p className="card-subtitle">Inicia sesión para ingresar a tu cuenta.</p>
          </div>
          
          {errorMensaje && <div style={{ color: '#ba1a1a', marginBottom: '15px', textAlign: 'center' }}>{errorMensaje}</div>}
          
          <form className="login-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label" htmlFor="email">Email</label>
              <div className="input-wrapper">
                <div className="input-icon-container">
                  <span className="material-symbols-outlined icon-size">mail</span>
                </div>
                <input 
                  className="form-input" 
                  id="email" 
                  name="email" 
                  placeholder="user@example.com" 
                  required 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>
            
            <div className="form-group">
              <label className="form-label" htmlFor="password">Password</label>
              <div className="input-wrapper" style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                <div className="input-icon-container">
                  <span className="material-symbols-outlined icon-size">lock</span>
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
                  style={{ paddingRight: '40px' }}
                />
                
                <span 
                  className="material-symbols-outlined" 
                  style={{ 
                    position: 'absolute', 
                    right: '10px', 
                    cursor: 'pointer',
                    userSelect: 'none', 
                    color: '#666'
                  }}
                  onMouseDown={() => setShowPassword(true)}
                  onMouseUp={() => setShowPassword(false)}
                  onMouseLeave={() => setShowPassword(false)}
                  onTouchStart={() => setShowPassword(true)}
                  onTouchEnd={() => setShowPassword(false)}
                >
                  {showPassword ? 'visibility' : 'visibility_off'}
                </span>

              </div>
            </div>
            
            <div className="form-options">
              <div className="remember-me-container">
                <input className="form-checkbox" id="remember-me" name="remember-me" type="checkbox" />
                <label className="checkbox-label" htmlFor="remember-me">Remember me</label>
              </div>
              <div className="forgot-password-container">
                <a className="forgot-password-link" href="#">Forgot password?</a>
              </div>
            </div>
            
            <button className="submit-btn" type="submit">Log In</button>
          </form>
          
          <div className="card-footer">
            <p className="footer-text">
              Don't have an account? <a className="signup-link" href="#">Sign up for free</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;