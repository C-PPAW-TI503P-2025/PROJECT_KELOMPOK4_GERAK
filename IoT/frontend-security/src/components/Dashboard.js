import React, { useState, useEffect } from 'react';
import { ShieldCheck, ShieldAlert, History, RefreshCw, LogOut, Lock, Unlock, Activity, Bell } from 'lucide-react';

const Dashboard = ({ user, onLogout }) => {
  const [logs, setLogs] = useState([]);
  const [status, setStatus] = useState("AMAN");
  const [lastUpdate, setLastUpdate] = useState("");

  const API_URL = "http://localhost:3000/api/motion-logs"; 
  const CONTROL_URL = "http://localhost:3000/api/device/update"; 

  const fetchLogs = async () => {
    try {
      const response = await fetch(API_URL);
      const data = await response.json();
      setLogs(data);
      setLastUpdate(new Date().toLocaleTimeString());

      if (data.length > 0) {
        const latestTime = new Date(data[0].detected_at).getTime();
        const now = new Date().getTime();
        const diffInSeconds = (now - latestTime) / 1000;

        if (diffInSeconds < 10) { 
          setStatus("BAHAYA");
        } else {
          setStatus("AMAN");
        }
      }
    } catch (error) {
      console.error("Gagal ambil data:", error);
    }
  };

  const handleControl = async (command) => {
    try {
      await fetch("http://localhost:3000/api/device/update", {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          status: command, // 'armed' atau 'offline'
          device_id: 1
        })
      });
      
      alert(`Sistem diubah ke: ${command.toUpperCase()}`);
      fetchLogs(); // Refresh tampilan
    } catch (error) {
      alert("Gagal update status device");
    }
  };

  useEffect(() => {
    fetchLogs();
    const interval = setInterval(fetchLogs, 2000);
    return () => clearInterval(interval);
  }, []);

  const styles = {
    container: { 
      fontFamily: "'Inter', 'Segoe UI', sans-serif", 
      background: 'linear-gradient(135deg, #1e1b4b 0%, #312e81 50%, #1e293b 100%)',
      minHeight: '100vh', 
      padding: '25px 20px',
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
    content: {
      maxWidth: 1200,
      margin: '0 auto',
      position: 'relative',
      zIndex: 1
    },
    
    // HEADER
    header: {
      marginBottom: 30,
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    },
    greeting: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      padding: '12px 20px',
      background: 'rgba(255, 255, 255, 0.05)',
      backdropFilter: 'blur(10px)',
      border: '1px solid rgba(255, 255, 255, 0.1)',
      borderRadius: 12,
    },
    greetingText: {
      color: '#e2e8f0',
      fontSize: '0.95rem',
      fontWeight: '500'
    },
    userName: {
      color: '#60a5fa',
      fontWeight: '700'
    },
    logoutBtn: { 
      backgroundColor: 'rgba(239, 68, 68, 0.2)',
      backdropFilter: 'blur(10px)',
      border: '1px solid rgba(239, 68, 68, 0.3)',
      color: '#fca5a5',
      padding: '10px 20px',
      borderRadius: 12,
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      fontSize: '0.9rem',
      fontWeight: '600',
      transition: 'all 0.3s ease'
    },
    
    // STATUS SECTION
    statusGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
      gap: 20,
      marginBottom: 25
    },
    statusCard: { 
      padding: '30px',
      background: status === "AMAN" 
        ? 'linear-gradient(135deg, rgba(16, 185, 129, 0.2) 0%, rgba(5, 150, 105, 0.1) 100%)'
        : 'linear-gradient(135deg, rgba(239, 68, 68, 0.2) 0%, rgba(220, 38, 38, 0.1) 100%)',
      backdropFilter: 'blur(20px)',
      borderRadius: 16,
      border: '1px solid',
      borderColor: status === "AMAN" ? 'rgba(16, 185, 129, 0.3)' : 'rgba(239, 68, 68, 0.3)',
      position: 'relative',
      overflow: 'hidden',
      transition: 'all 0.3s ease'
    },
    statusGlow: {
      position: 'absolute',
      top: -50,
      right: -50,
      width: 150,
      height: 150,
      borderRadius: '50%',
      background: status === "AMAN" 
        ? 'radial-gradient(circle, rgba(16, 185, 129, 0.3) 0%, transparent 70%)'
        : 'radial-gradient(circle, rgba(239, 68, 68, 0.3) 0%, transparent 70%)',
      filter: 'blur(40px)'
    },
    statusHeader: {
      display: 'flex',
      alignItems: 'center',
      gap: 15,
      marginBottom: 15,
      position: 'relative',
      zIndex: 1
    },
    statusIconWrapper: {
      width: 56,
      height: 56,
      borderRadius: 12,
      background: status === "AMAN" 
        ? 'rgba(16, 185, 129, 0.2)' 
        : 'rgba(239, 68, 68, 0.2)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      animation: status === "BAHAYA" ? 'pulse 2s infinite' : 'none'
    },
    statusText: { 
      margin: 0,
      fontSize: '1.8rem',
      fontWeight: '800',
      color: 'white',
      letterSpacing: '1px'
    },
    statusDesc: {
      margin: '8px 0 0',
      fontSize: '0.95rem',
      color: 'rgba(255,255,255,0.8)',
      position: 'relative',
      zIndex: 1
    },
    
    // STATS CARDS
    statsCard: {
      padding: '25px',
      background: 'rgba(255, 255, 255, 0.05)',
      backdropFilter: 'blur(20px)',
      borderRadius: 16,
      border: '1px solid rgba(255, 255, 255, 0.1)',
      transition: 'all 0.3s ease'
    },
    statsHeader: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      marginBottom: 15
    },
    statsIcon: {
      width: 40,
      height: 40,
      borderRadius: 10,
      background: 'rgba(96, 165, 250, 0.2)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    },
    statsLabel: {
      fontSize: '0.85rem',
      color: '#94a3b8',
      fontWeight: '500',
      textTransform: 'uppercase',
      letterSpacing: '0.5px'
    },
    statsValue: {
      fontSize: '2rem',
      fontWeight: '700',
      color: '#e2e8f0',
      marginTop: 8
    },
    
    // CONTROL PANEL
    controlPanel: { 
      marginBottom: 25,
      padding: '30px',
      background: 'rgba(255, 255, 255, 0.05)',
      backdropFilter: 'blur(20px)',
      borderRadius: 16,
      border: '1px solid rgba(255, 255, 255, 0.1)'
    },
    controlTitle: {
      margin: '0 0 20px 0',
      fontSize: '1.15rem',
      fontWeight: '700',
      color: '#e2e8f0',
      display: 'flex',
      alignItems: 'center',
      gap: 10
    },
    controlButtons: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
      gap: 15
    },
    btnArm: { 
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 10,
      background: 'linear-gradient(135deg, #dc2626 0%, #991b1b 100%)',
      color: 'white',
      border: 'none',
      padding: '14px 28px',
      borderRadius: 12,
      cursor: 'pointer',
      fontWeight: '700',
      fontSize: '0.95rem',
      transition: 'all 0.3s ease',
      boxShadow: '0 4px 20px rgba(220, 38, 38, 0.3)'
    },
    btnDisarm: { 
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 10,
      background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
      color: 'white',
      border: 'none',
      padding: '14px 28px',
      borderRadius: 12,
      cursor: 'pointer',
      fontWeight: '700',
      fontSize: '0.95rem',
      transition: 'all 0.3s ease',
      boxShadow: '0 4px 20px rgba(16, 185, 129, 0.3)'
    },

    // LOGS TABLE
    logsSection: {
      marginBottom: 20
    },
    logsHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 15
    },
    logsTitle: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      fontSize: '1.15rem',
      fontWeight: '700',
      color: '#e2e8f0',
      margin: 0
    },
    updateBadge: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      fontSize: '0.8rem',
      color: '#94a3b8',
      backgroundColor: 'rgba(255, 255, 255, 0.05)',
      backdropFilter: 'blur(10px)',
      padding: '8px 14px',
      borderRadius: 10,
      border: '1px solid rgba(255, 255, 255, 0.1)'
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
      fontSize: '0.9rem',
      fontWeight: '500'
    },
    emptyRow: {
      textAlign: 'center',
      padding: '50px 20px',
      color: '#64748b',
      fontSize: '0.95rem'
    },
    badgeSuccess: { 
      backgroundColor: 'rgba(16, 185, 129, 0.2)',
      color: '#6ee7b7',
      padding: '6px 12px',
      borderRadius: 8,
      fontSize: '0.8rem',
      fontWeight: '700',
      border: '1px solid rgba(16, 185, 129, 0.3)',
      display: 'inline-flex',
      alignItems: 'center',
      gap: 5
    },
    badgePending: { 
      backgroundColor: 'rgba(251, 146, 60, 0.2)',
      color: '#fdba74',
      padding: '6px 12px',
      borderRadius: 8,
      fontSize: '0.8rem',
      fontWeight: '700',
      border: '1px solid rgba(251, 146, 60, 0.3)',
      display: 'inline-flex',
      alignItems: 'center',
      gap: 5
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.backgroundPattern} />
      
      <style>
        {`
          @keyframes pulse {
            0%, 100% { transform: scale(1); opacity: 1; }
            50% { transform: scale(1.05); opacity: 0.9; }
          }
          
          button:hover {
            transform: translateY(-2px);
            box-shadow: 0 8px 30px rgba(0,0,0,0.4) !important;
          }
          
          tbody tr:hover {
            background-color: rgba(255, 255, 255, 0.05) !important;
          }
          
          .stats-card:hover {
            transform: translateY(-2px);
            box-shadow: 0 8px 30px rgba(0,0,0,0.2);
          }
        `}
      </style>

      <div style={styles.content}>
        {/* HEADER */}
        <div style={styles.header}>
          <div style={styles.greeting}>
            <div style={{
              width: 36,
              height: 36,
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #60a5fa 0%, #3b82f6 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: '700',
              color: 'white',
              fontSize: '0.9rem'
            }}>
              {user.nama.charAt(0).toUpperCase()}
            </div>
            <div style={styles.greetingText}>
              Halo, <span style={styles.userName}>{user.nama}</span> 👋
            </div>
          </div>
          <button onClick={onLogout} style={styles.logoutBtn}>
            <LogOut size={16}/> Logout
          </button>
        </div>

        {/* STATUS & STATS GRID */}
        <div style={styles.statusGrid}>
          {/* Main Status Card */}
          <div style={styles.statusCard}>
            <div style={styles.statusGlow} />
            <div style={styles.statusHeader}>
              <div style={styles.statusIconWrapper}>
                {status === "AMAN" ? 
                  <ShieldCheck size={28} color="white"/> : 
                  <ShieldAlert size={28} color="white"/>
                }
              </div>
            </div>
            <h1 style={styles.statusText}>STATUS: {status}</h1>
            <p style={styles.statusDesc}>
              {status === "AMAN" ? "Sistem Keamanan Stabil" : "⚠️ Gerakan Terdeteksi!"}
            </p>
          </div>

          {/* Stats Cards */}
          <div style={{...styles.statsCard}} className="stats-card">
            <div style={styles.statsHeader}>
              <div style={styles.statsIcon}>
                <Activity size={20} color="#60a5fa"/>
              </div>
              <div style={styles.statsLabel}>Total List yang Tertampil</div>
            </div>
            <div style={styles.statsValue}>{logs.length}</div>
          </div>

          <div style={{...styles.statsCard}} className="stats-card">
            <div style={styles.statsHeader}>
              <div style={styles.statsIcon}>
                <Bell size={20} color="#60a5fa"/>
              </div>
              <div style={styles.statsLabel}>Notifikasi Terkirim</div>
            </div>
            <div style={styles.statsValue}>
              {logs.filter(log => log.is_notified).length}
            </div>
          </div>
        </div>

        {/* CONTROL PANEL */}
        <div style={styles.controlPanel}>
          <h3 style={styles.controlTitle}>
            <Lock size={20}/> Kontrol Keamanan Jarak Jauh
          </h3>
          <div style={styles.controlButtons}>
            <button onClick={() => handleControl('armed')} style={styles.btnArm}>
              <Lock size={18}/> AKTIFKAN (ARM)
            </button>

            <button onClick={() => handleControl('standby')} style={styles.btnDisarm}>
              <Unlock size={18}/> MATIKAN (DISARM/STANDBY)
            </button>
          </div>
        </div>

        {/* LOGS TABLE */}
        <div style={styles.logsSection}>
          <div style={styles.logsHeader}>
            <h2 style={styles.logsTitle}>
              <History size={22}/> Riwayat Deteksi
            </h2>
            <div style={styles.updateBadge}>
              <RefreshCw size={12}/> {lastUpdate}
            </div>
          </div>

          <div style={styles.tableWrapper}>
            <table style={styles.table}>
              <thead style={styles.thead}>
                <tr>
                  <th style={styles.th}>Waktu Kejadian</th>
                  <th style={styles.th}>Device ID</th>
                  <th style={styles.th}>Status Notifikasi</th>
                </tr>
              </thead>
              <tbody>
                {logs.length > 0 ? (
                  logs.map((log) => (
                    <tr key={log.id} style={styles.tr}>
                      <td style={styles.td}>
                        {new Date(log.detected_at).toLocaleString('id-ID')}
                      </td>
                      <td style={styles.td}>Device-{log.device_id}</td>
                      <td style={styles.td}>
                        {log.is_notified ? 
                          <span style={styles.badgeSuccess}>✓ Terkirim</span> : 
                          <span style={styles.badgePending}>⏳ Pending</span>
                        }
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="3" style={styles.emptyRow}>
                      Belum ada data gerakan terdeteksi
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;