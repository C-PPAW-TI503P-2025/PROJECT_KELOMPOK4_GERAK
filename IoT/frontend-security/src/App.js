import React, { useState, useEffect } from 'react';
import Dashboard from './components/Dashboard';
import AdminDashboard from './components/AdminDashboard';
import Auth from './components/Auth';

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // 1. Cek Sesi saat aplikasi dibuka
  useEffect(() => {
    const savedUser = sessionStorage.getItem('iot_user'); 
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  // 2. FUNGSI LOGIN (Sesi Disimpan)
  const handleLogin = (userData) => {
    setUser(userData);
    sessionStorage.setItem('iot_user', JSON.stringify(userData));
  };

  // 3. FUNGSI LOGOUT (Panggil API agar alat Offline)
  const handleLogout = async () => {
    try {
      // Memanggil API logout agar status di DB berubah jadi 'offline'
      await fetch("http://localhost:3000/api/logout", { method: 'POST' });
    } catch (error) {
      console.error("Gagal sinkronisasi logout ke server");
    }

    // Hapus sesi lokal
    setUser(null);
    sessionStorage.removeItem('iot_user');
  };

  if (loading) return <div style={{textAlign: 'center', marginTop: '50px'}}>Loading System...</div>;

  return (
    <>
      {user ? (
        user.role === 'admin' ? (
            <AdminDashboard user={user} onLogout={handleLogout} />
        ) : (
            <Dashboard user={user} onLogout={handleLogout} />
        )
      ) : (
        <Auth onLoginSuccess={handleLogin} />
      )}
    </>
  );
}

export default App;