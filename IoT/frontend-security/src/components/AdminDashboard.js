import React, { useState, useEffect } from 'react';
import { Users, Wifi, FileText, Home, LogOut, Trash2, Plus, Lock, Unlock, Shield } from 'lucide-react';

const AdminDashboard = ({ user, onLogout }) => {
  const [activeTab, setActiveTab] = useState('home');
  const [dataList, setDataList] = useState([]);
  const [newUser, setNewUser] = useState({ nama: '', email: '', password: '', role: 'user' });

  const fetchData = async (type) => {
    try {
      let url = "";
      if (type === 'users') url = "http://localhost:3000/api/auth/users";
      else if (type === 'devices') url = "http://localhost:3000/api/admin/devices";
      else if (type === 'logs') url = "http://localhost:3000/api/admin/logs";
      
      const response = await fetch(url);
      const data = await response.json();
      setDataList(data);
    } catch (error) {
      console.error("Gagal ambil data:", error);
    }
  };

  useEffect(() => {
    if (activeTab !== 'home') {
      setDataList([]); 
      fetchData(activeTab);
    }
  }, [activeTab]);

  const handleDeleteUser = async (id) => {
    if(!window.confirm("Yakin ingin menghapus user ini?")) return;
    try {
        const response = await fetch(`http://localhost:3000/api/auth/users/${id}`, {
          method: 'DELETE'
        });
        if (response.ok) {
          alert("User dihapus!");
          fetchData('users');
        }
    } catch (err) {
        alert("Gagal hapus user");
    }
  };

  const handleCreateUser = async () => {
      if (!newUser.nama || !newUser.email || !newUser.password) {
        alert("Semua field harus diisi!");
        return;
      }
      
      try {
          const response = await fetch("http://localhost:3000/api/auth/create-user", {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(newUser)
          });
          if (response.ok) {
            alert("User baru berhasil dibuat!");
            setNewUser({ nama: '', email: '', password: '', role: 'user' }); 
            fetchData('users');
          }
      } catch (err) {
          alert("Gagal membuat user. Cek email mungkin duplikat.");
      }
  };

  const handleDeviceControl = async (id, status) => {
    try {
        const response = await fetch("http://localhost:3000/api/device/update", {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            device_id: id,
            status: status
          })
        });
        if (response.ok) {
          alert(`Status Device #${id} berhasil diubah ke ${status.toUpperCase()}`);
          fetchData('devices');
        }
    } catch (error) {
        alert("Gagal update status device");
    }
  };

  const styles = {
    container: { 
      fontFamily: "'Inter', 'Segoe UI', sans-serif", 
      background: 'linear-gradient(135deg, #1e1b4b 0%, #312e81 50%, #1e293b 100%)',
      minHeight: '100vh',
      position: 'relative',
      overflow: 'hidden'
    },
    backgroundPattern: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(120, 119, 198, 0.1) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(59, 130, 246, 0.1) 0%, transparent 50%)',
      pointerEvents: 'none'
    },
    header: {
      background: 'rgba(0, 0, 0, 0.2)',
      backdropFilter: 'blur(20px)',
      borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
      padding: '20px 30px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      position: 'relative',
      zIndex: 10
    },
    logo: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      cursor: 'pointer'
    },
    logoIcon: {
      width: 40,
      height: 40,
      borderRadius: 10,
      background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    },
    logoText: {
      fontSize: '1.4rem',
      fontWeight: '800',
      color: '#e2e8f0',
      margin: 0
    },
    headerRight: {
      display: 'flex',
      alignItems: 'center',
      gap: 15
    },
    greeting: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      padding: '10px 18px',
      background: 'rgba(255, 255, 255, 0.05)',
      backdropFilter: 'blur(10px)',
      border: '1px solid rgba(255, 255, 255, 0.1)',
      borderRadius: 10
    },
    userAvatar: {
      width: 32,
      height: 32,
      borderRadius: '50%',
      background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontWeight: '700',
      color: 'white',
      fontSize: '0.85rem'
    },
    userName: {
      color: '#e2e8f0',
      fontSize: '0.9rem',
      fontWeight: '600'
    },
    navBtn: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      padding: '10px 18px',
      background: 'rgba(255, 255, 255, 0.05)',
      backdropFilter: 'blur(10px)',
      border: '1px solid rgba(255, 255, 255, 0.1)',
      borderRadius: 10,
      color: '#e2e8f0',
      cursor: 'pointer',
      fontSize: '0.9rem',
      fontWeight: '600',
      transition: 'all 0.3s ease'
    },
    logoutBtn: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      padding: '10px 18px',
      background: 'rgba(239, 68, 68, 0.2)',
      backdropFilter: 'blur(10px)',
      border: '1px solid rgba(239, 68, 68, 0.3)',
      borderRadius: 10,
      color: '#fca5a5',
      cursor: 'pointer',
      fontSize: '0.9rem',
      fontWeight: '600',
      transition: 'all 0.3s ease'
    },
    content: {
      maxWidth: 1200,
      margin: '0 auto',
      padding: '30px 20px',
      position: 'relative',
      zIndex: 1
    },
    homeGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
      gap: 20,
      marginTop: 20
    },
    menuCard: {
      padding: '35px',
      background: 'rgba(255, 255, 255, 0.05)',
      backdropFilter: 'blur(20px)',
      borderRadius: 16,
      border: '1px solid rgba(255, 255, 255, 0.1)',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      position: 'relative',
      overflow: 'hidden'
    },
    cardGlow: {
      position: 'absolute',
      top: -50,
      right: -50,
      width: 150,
      height: 150,
      borderRadius: '50%',
      filter: 'blur(60px)',
      opacity: 0.5
    },
    cardIcon: {
      width: 56,
      height: 56,
      borderRadius: 12,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: 20,
      position: 'relative',
      zIndex: 1
    },
    cardTitle: {
      fontSize: '1.3rem',
      fontWeight: '700',
      color: '#e2e8f0',
      margin: '0 0 10px 0',
      position: 'relative',
      zIndex: 1
    },
    cardDesc: {
      fontSize: '0.9rem',
      color: '#94a3b8',
      lineHeight: '1.5',
      position: 'relative',
      zIndex: 1
    },
    sectionTitle: {
      fontSize: '1.5rem',
      fontWeight: '700',
      color: '#e2e8f0',
      margin: '0 0 25px 0',
      display: 'flex',
      alignItems: 'center',
      gap: 12
    },
    formCard: {
      padding: '25px',
      background: 'rgba(255, 255, 255, 0.05)',
      backdropFilter: 'blur(20px)',
      borderRadius: 16,
      border: '1px solid rgba(255, 255, 255, 0.1)',
      marginBottom: 25
    },
    formTitle: {
      fontSize: '1.1rem',
      fontWeight: '700',
      color: '#e2e8f0',
      margin: '0 0 20px 0',
      display: 'flex',
      alignItems: 'center',
      gap: 10
    },
    formGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
      gap: 12
    },
    input: {
      padding: '12px 16px',
      background: 'rgba(0, 0, 0, 0.2)',
      border: '1px solid rgba(255, 255, 255, 0.1)',
      borderRadius: 10,
      color: '#e2e8f0',
      fontSize: '0.9rem',
      outline: 'none',
      transition: 'all 0.3s ease'
    },
    select: {
      padding: '12px 16px',
      background: 'rgba(0, 0, 0, 0.2)',
      border: '1px solid rgba(255, 255, 255, 0.1)',
      borderRadius: 10,
      color: '#e2e8f0',
      fontSize: '0.9rem',
      outline: 'none',
      cursor: 'pointer'
    },
    btnPrimary: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
      padding: '12px 24px',
      background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
      border: 'none',
      borderRadius: 10,
      color: 'white',
      fontSize: '0.9rem',
      fontWeight: '700',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      boxShadow: '0 4px 20px rgba(16, 185, 129, 0.3)'
    },
    tableWrapper: {
      background: 'rgba(255, 255, 255, 0.05)',
      backdropFilter: 'blur(20px)',
      borderRadius: 16,
      border: '1px solid rgba(255, 255, 255, 0.1)',
      overflow: 'hidden'
    },
    table: {
      width: '100%',
      borderCollapse: 'collapse'
    },
    thead: {
      background: 'rgba(0, 0, 0, 0.2)'
    },
    th: {
      padding: '16px 20px',
      fontSize: '0.8rem',
      color: '#94a3b8',
      fontWeight: '700',
      textAlign: 'left',
      textTransform: 'uppercase',
      letterSpacing: '0.5px'
    },
    tr: {
      borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
      transition: 'all 0.2s ease'
    },
    td: {
      padding: '18px 20px',
      color: '#e2e8f0',
      fontSize: '0.9rem'
    },
    badge: {
      padding: '6px 12px',
      borderRadius: 8,
      fontSize: '0.75rem',
      fontWeight: '700',
      display: 'inline-block'
    },
    badgeAdmin: {
      background: 'rgba(239, 68, 68, 0.2)',
      color: '#fca5a5',
      border: '1px solid rgba(239, 68, 68, 0.3)'
    },
    badgeUser: {
      background: 'rgba(59, 130, 246, 0.2)',
      color: '#93c5fd',
      border: '1px solid rgba(59, 130, 246, 0.3)'
    },
    badgeArmed: {
      background: 'rgba(16, 185, 129, 0.2)',
      color: '#6ee7b7',
      border: '1px solid rgba(16, 185, 129, 0.3)'
    },
    badgeStandby: {
      background: 'rgba(251, 146, 60, 0.2)',
      color: '#fdba74',
      border: '1px solid rgba(251, 146, 60, 0.3)'
    },
    badgeOffline: {
      background: 'rgba(100, 116, 139, 0.2)',
      color: '#cbd5e1',
      border: '1px solid rgba(100, 116, 139, 0.3)'
    },
    btnGroup: {
      display: 'flex',
      gap: 8
    },
    btnSmall: {
      display: 'flex',
      alignItems: 'center',
      gap: 6,
      padding: '8px 14px',
      border: 'none',
      borderRadius: 8,
      fontSize: '0.8rem',
      fontWeight: '600',
      cursor: 'pointer',
      transition: 'all 0.3s ease'
    },
    btnArm: {
      background: 'linear-gradient(135deg, #dc2626 0%, #991b1b 100%)',
      color: 'white',
      boxShadow: '0 2px 10px rgba(220, 38, 38, 0.3)'
    },
    btnDisarm: {
      background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
      color: 'white',
      boxShadow: '0 2px 10px rgba(16, 185, 129, 0.3)'
    },
    btnDelete: {
      background: 'rgba(239, 68, 68, 0.2)',
      color: '#fca5a5',
      border: '1px solid rgba(239, 68, 68, 0.3)'
    },
    badgeSuccess: {
      background: 'rgba(16, 185, 129, 0.2)',
      color: '#6ee7b7',
      border: '1px solid rgba(16, 185, 129, 0.3)'
    },
    badgeFailed: {
      background: 'rgba(239, 68, 68, 0.2)',
      color: '#fca5a5',
      border: '1px solid rgba(239, 68, 68, 0.3)'
    }
  };

  const renderHome = () => (
    <div style={styles.homeGrid}>
      <div style={{...styles.menuCard}} onClick={() => setActiveTab('users')} className="menu-card">
        <div style={{...styles.cardGlow, background: 'radial-gradient(circle, rgba(59, 130, 246, 0.3) 0%, transparent 70%)'}} />
        <div style={{...styles.cardIcon, background: 'rgba(59, 130, 246, 0.2)'}}>
          <Users size={28} color="#60a5fa"/>
        </div>
        <h3 style={styles.cardTitle}>User Management</h3>
        <p style={styles.cardDesc}>Kelola akses pengguna, tambah dan hapus user dari sistem keamanan</p>
      </div>

      <div style={{...styles.menuCard}} onClick={() => setActiveTab('devices')} className="menu-card">
        <div style={{...styles.cardGlow, background: 'radial-gradient(circle, rgba(16, 185, 129, 0.3) 0%, transparent 70%)'}} />
        <div style={{...styles.cardIcon, background: 'rgba(16, 185, 129, 0.2)'}}>
          <Wifi size={28} color="#10b981"/>
        </div>
        <h3 style={styles.cardTitle}>IoT Devices</h3>
        <p style={styles.cardDesc}>Monitor dan kontrol status semua perangkat IoT secara real-time</p>
      </div>

      <div style={{...styles.menuCard}} onClick={() => setActiveTab('logs')} className="menu-card">
        <div style={{...styles.cardGlow, background: 'radial-gradient(circle, rgba(251, 146, 60, 0.3) 0%, transparent 70%)'}} />
        <div style={{...styles.cardIcon, background: 'rgba(251, 146, 60, 0.2)'}}>
          <FileText size={28} color="#fb923c"/>
        </div>
        <h3 style={styles.cardTitle}>System Logs</h3>
        <p style={styles.cardDesc}>Lihat riwayat lengkap aktivitas dan deteksi gerakan sistem</p>
      </div>
    </div>
  );

  const renderUsers = () => (
    <div>
      <h2 style={styles.sectionTitle}>
        <Users size={24}/> Manajemen Pengguna
      </h2>

      <div style={styles.formCard}>
        <h4 style={styles.formTitle}>
          <Plus size={18}/> Tambah User Baru
        </h4>
        <div style={styles.formGrid}>
          <input 
            type="text" 
            placeholder="Nama Lengkap" 
            value={newUser.nama} 
            onChange={e => setNewUser({...newUser, nama: e.target.value})} 
            style={styles.input}
          />
          <input 
            type="email" 
            placeholder="Email" 
            value={newUser.email} 
            onChange={e => setNewUser({...newUser, email: e.target.value})} 
            style={styles.input}
          />
          <input 
            type="password" 
            placeholder="Password" 
            value={newUser.password} 
            onChange={e => setNewUser({...newUser, password: e.target.value})} 
            style={styles.input}
          />
          <select 
            value={newUser.role} 
            onChange={e => setNewUser({...newUser, role: e.target.value})} 
            style={styles.select}
          >
            <option value="user">User Biasa</option>
            <option value="admin">Admin</option>
          </select>
          <button onClick={handleCreateUser} style={styles.btnPrimary}>
            <Plus size={16}/> Simpan User
          </button>
        </div>
      </div>

      <div style={styles.tableWrapper}>
        <table style={styles.table}>
          <thead style={styles.thead}>
            <tr>
              <th style={styles.th}>ID</th>
              <th style={styles.th}>Nama</th>
              <th style={styles.th}>Email</th>
              <th style={styles.th}>Role</th>
              <th style={styles.th}>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {dataList.map(u => (
              <tr key={u.id_user} style={styles.tr}>
                <td style={styles.td}>#{u.id_user}</td>
                <td style={styles.td}>{u.nama}</td>
                <td style={styles.td}>{u.email}</td>
                <td style={styles.td}>
                  <span style={{...styles.badge, ...(u.role === 'admin' ? styles.badgeAdmin : styles.badgeUser)}}>
                    {(u.role || 'USER').toUpperCase()}
                  </span>
                </td>
                <td style={styles.td}>
                  {u.role !== 'admin' && (
                    <button 
                      onClick={() => handleDeleteUser(u.id_user)} 
                      style={{...styles.btnSmall, ...styles.btnDelete}}
                    >
                      <Trash2 size={14}/> Hapus
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderDevices = () => (
    <div>
      <h2 style={styles.sectionTitle}>
        <Wifi size={24}/> Status & Kontrol Perangkat IoT
      </h2>

      <div style={styles.tableWrapper}>
        <table style={styles.table}>
          <thead style={styles.thead}>
            <tr>
              <th style={styles.th}>Device ID</th>
              <th style={styles.th}>Lokasi</th>
              <th style={styles.th}>Status</th>
              <th style={styles.th}>Keterangan</th>
              <th style={styles.th}>Kontrol</th>
            </tr>
          </thead>
          <tbody>
            {dataList.map(d => (
              <tr key={d.id} style={styles.tr}>
                <td style={styles.td}>
                  <strong>#{d.id}</strong>
                </td>
                <td style={styles.td}>
                  <div>
                    <div style={{fontWeight: '600'}}>{d.device_name || d.name || 'Tanpa Nama'}</div>
                    <div style={{fontSize: '0.8rem', color: '#94a3b8', marginTop: '4px'}}>{d.location}</div>
                  </div>
                </td>
                <td style={styles.td}>
                  <span style={{
                    ...styles.badge,
                    ...(d.status === 'armed' ? styles.badgeArmed : 
                        d.status === 'standby' ? styles.badgeStandby : 
                        styles.badgeOffline)
                  }}>
                    {(d.status || 'UNKNOWN').toUpperCase()}
                  </span>
                </td>
                <td style={styles.td}>
                  {d.status === 'offline' ? '🔒 Terkunci (Logout)' : 
                   d.status === 'standby' ? '🟡 Siap (Login)' : 
                   d.status === 'armed' ? '✅ Sensor Aktif' : 'Unknown'}
                </td>
                <td style={styles.td}>
                  <div style={styles.btnGroup}>
                    <button 
                      onClick={() => handleDeviceControl(d.id, 'armed')} 
                      style={{...styles.btnSmall, ...styles.btnArm}}
                      title="Aktifkan Mode Waspada"
                    >
                      <Lock size={14}/> ARM
                    </button>
                    <button 
                      onClick={() => handleDeviceControl(d.id, 'standby')} 
                      style={{...styles.btnSmall, ...styles.btnDisarm}}
                      title="Nonaktifkan Alarm"
                    >
                      <Unlock size={14}/> DISARM
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderLogs = () => (
    <div>
      <h2 style={styles.sectionTitle}>
        <FileText size={24}/> System Logs
      </h2>

      <div style={styles.tableWrapper}>
        <table style={styles.table}>
          <thead style={styles.thead}>
            <tr>
              <th style={styles.th}>ID</th>
              <th style={styles.th}>Device</th>
              <th style={styles.th}>Waktu Deteksi</th>
              <th style={styles.th}>Status Notifikasi</th>
            </tr>
          </thead>
          <tbody>
            {dataList.length > 0 ? dataList.map(l => (
              <tr key={l.id} style={styles.tr}>
                <td style={styles.td}>#{l.id}</td>
                <td style={styles.td}>Device-{l.device_id}</td>
                <td style={styles.td}>
                  {l.detected_at ? new Date(l.detected_at).toLocaleString('id-ID') : '-'}
                </td>
                <td style={styles.td}>
                  <span style={{
                    ...styles.badge,
                    ...(l.is_notified ? styles.badgeSuccess : styles.badgeFailed)
                  }}>
                    {l.is_notified ? '✓ Terkirim' : '✗ Gagal'}
                  </span>
                </td>
              </tr>
            )) : (
              <tr>
                <td colSpan="4" style={{...styles.td, textAlign: 'center', padding: '40px', color: '#64748b'}}>
                  Belum ada log yang tersedia
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );

  return (
    <div style={styles.container}>
      <div style={styles.backgroundPattern} />
      
      <style>
        {`
          button:hover {
            transform: translateY(-2px);
            filter: brightness(1.1);
          }
          
          tbody tr:hover {
            background-color: rgba(255, 255, 255, 0.05) !important;
          }
          
          input:focus, select:focus {
            border-color: rgba(96, 165, 250, 0.5) !important;
            box-shadow: 0 0 0 3px rgba(96, 165, 250, 0.1);
          }
          
          .menu-card:hover {
            transform: translateY(-5px);
            box-shadow: 0 10px 40px rgba(0,0,0,0.3);
          }
        `}
      </style>

      <div style={styles.header}>
        <div style={styles.logo} onClick={() => setActiveTab('home')}>
          <div style={styles.logoIcon}>
            <Shield size={22} color="white"/>
          </div>
          <h1 style={styles.logoText}>ADMIN PANEL</h1>
        </div>

        <div style={styles.headerRight}>
          <div style={styles.greeting}>
            <div style={styles.userAvatar}>
              {user.nama.charAt(0).toUpperCase()}
            </div>
            <span style={styles.userName}>{user.nama}</span>
          </div>
          
          {activeTab !== 'home' && (
            <button onClick={() => setActiveTab('home')} style={styles.navBtn}>
              <Home size={16}/> Home
            </button>
          )}
          
          <button onClick={onLogout} style={styles.logoutBtn}>
            <LogOut size={16}/> Logout
          </button>
        </div>
      </div>

      <div style={styles.content}>
        {activeTab === 'home' && renderHome()}
        {activeTab === 'users' && renderUsers()}
        {activeTab === 'devices' && renderDevices()}
        {activeTab === 'logs' && renderLogs()}
      </div>
    </div>
  );
};

export default AdminDashboard;