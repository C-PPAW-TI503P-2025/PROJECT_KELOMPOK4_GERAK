import React, { useState } from 'react';
import axios from 'axios';

// TIDAK PERLU IMPORT GAMBAR DARI PUBLIC
// Kita langsung panggil path string-nya saja di CSS

const Auth = ({ onLoginSuccess }) => {
  const [isRegister, setIsRegister] = useState(false);
  const [formData, setFormData] = useState({ nama: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  // Handle Input
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle Submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');
    setLoading(true);

    const url = isRegister 
      ? 'http://localhost:3000/api/register' 
      : 'http://localhost:3000/api/login';

    try {
      const response = await axios.post(url, formData);

      if (isRegister) {
        setMessage('✅ Registrasi Berhasil! Mengalihkan...');
        setTimeout(() => {
            setIsRegister(false);
            setFormData({ nama: '', email: '', password: '' });
            setMessage('');
        }, 1500);
      } else {
        onLoginSuccess(response.data.user);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Terjadi kesalahan sistem');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      {/* Inject CSS Styles */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;600;700&display=swap');

        * { box-sizing: border-box; }

        .auth-container {
          min-height: 100vh;
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          
          /* === BAGIAN BACKGROUND IMAGE DARI PUBLIC === */
          background-color: #121212; 
          
          /* Akses langsung file di folder public dengan '/namafile.jpg' */
          background-image: linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.8)), 
                            url('/backgroundPAW.jpg');
          
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;
          /* =========================================== */

          font-family: 'Poppins', sans-serif;
          padding: 20px;
        }

        .auth-card {
          background: rgba(40, 40, 40, 0.65); /* Sedikit lebih gelap agar kontras */
          backdrop-filter: blur(12px);        /* Efek Kaca */
          -webkit-backdrop-filter: blur(12px);
          border: 1px solid rgba(255, 255, 255, 0.15);
          padding: 50px 40px;
          border-radius: 24px;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.6);
          width: 100%;
          max-width: 420px;
          text-align: center;
          color: white;
          animation: slideUp 0.8s cubic-bezier(0.2, 0.8, 0.2, 1);
        }

        @keyframes slideUp {
          from { opacity: 0; transform: translateY(50px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .logo-circle {
          width: 80px;
          height: 80px;
          background: linear-gradient(135deg, #00f260 0%, #0575e6 100%);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 20px;
          font-size: 35px;
          box-shadow: 0 0 20px rgba(0, 242, 96, 0.4);
        }

        h2 { margin: 0; font-weight: 700; letter-spacing: -0.5px; text-shadow: 0 2px 4px rgba(0,0,0,0.5); }
        p.subtitle { color: rgba(255,255,255,0.7); font-size: 14px; margin-top: 8px; }

        .form-group { margin-bottom: 20px; text-align: left; }
        
        label { 
          font-size: 12px; 
          font-weight: 600; 
          color: rgba(255,255,255,0.9); 
          margin-bottom: 8px; 
          display: block; 
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        input {
          width: 100%;
          padding: 14px 16px;
          border-radius: 12px;
          border: 2px solid rgba(255,255,255,0.1);
          background: rgba(0,0,0,0.4);
          color: white;
          font-size: 15px;
          outline: none;
          transition: all 0.3s ease;
        }

        input:focus {
          border-color: #00f260;
          background: rgba(0,0,0,0.6);
          box-shadow: 0 0 15px rgba(0, 242, 96, 0.1);
        }

        .btn-submit {
          width: 100%;
          padding: 16px;
          border-radius: 12px;
          border: none;
          background: linear-gradient(135deg, #00f260 0%, #0575e6 100%);
          color: white;
          font-weight: 700;
          font-size: 16px;
          cursor: pointer;
          transition: transform 0.2s, box-shadow 0.2s;
          margin-top: 10px;
        }

        .btn-submit:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 25px rgba(0, 242, 96, 0.4);
        }

        .footer-text { margin-top: 30px; font-size: 14px; color: rgba(255,255,255,0.6); }
        .link { color: #00f260; font-weight: 600; cursor: pointer; text-decoration: none; margin-left: 5px; }
        .link:hover { text-decoration: underline; color: #fff; }

        .alert { padding: 12px; border-radius: 8px; font-size: 14px; margin-bottom: 20px; font-weight: 500; }
        .alert-error { background: rgba(255, 71, 87, 0.2); border: 1px solid #ff4757; color: #ff6b81; }
        .alert-success { background: rgba(46, 213, 115, 0.2); border: 1px solid #2ed573; color: #2ed573; }
      `}</style>

      <div className="auth-card">
        
        <div className="logo-circle">
          {isRegister ? '📝' : '🛡️'}
        </div>

        <h2>{isRegister ? 'Join Smart Home' : 'Welcome Home'}</h2>
        <p className="subtitle">
          {isRegister 
            ? 'Buat akun untuk akses sistem keamanan.' 
            : 'Login untuk memantau CCTV & Sensor.'}
        </p>

        <form onSubmit={handleSubmit} style={{ marginTop: '30px' }}>
          
          {error && <div className="alert alert-error">⚠️ {error}</div>}
          {message && <div className="alert alert-success">🎉 {message}</div>}

          {isRegister && (
            <div className="form-group">
              <label>Nama Lengkap</label>
              <input 
                type="text" 
                name="nama" 
                placeholder="Nama Pengguna"
                value={formData.nama} 
                onChange={handleChange} 
                required 
              />
            </div>
          )}

          <div className="form-group">
            <label>Email Address</label>
            <input 
              type="email" 
              name="email" 
              placeholder="user@smarthome.com"
              value={formData.email} 
              onChange={handleChange} 
              required 
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input 
              type="password" 
              name="password" 
              placeholder="••••••••"
              value={formData.password} 
              onChange={handleChange} 
              required 
            />
          </div>

          <button 
            type="submit" 
            className="btn-submit"
            disabled={loading}
          >
            {loading ? 'Processing...' : (isRegister ? 'Create Account' : 'Secure Login')}
          </button>
        </form>

        <div className="footer-text">
          {isRegister ? 'Sudah punya akun?' : 'Belum punya akun?'}
          <span 
            className="link"
            onClick={() => { 
                setIsRegister(!isRegister); 
                setError(''); 
                setMessage(''); 
                setFormData({ nama: '', email: '', password: '' });
            }} 
          >
            {isRegister ? 'Login' : 'Daftar'}
          </span>
        </div>

      </div>
    </div>
  );
};

export default Auth;