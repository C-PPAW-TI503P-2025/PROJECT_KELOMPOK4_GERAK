import React, { useState } from 'react';

const Register = ({ onSwitch }) => {
    const [nama, setNama] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleRegister = async (e) => {
        e.preventDefault();
        try {
            const response = await fetch('http://localhost:3000/api/auth/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ nama, email, password })
            });

            const data = await response.json();

            if (response.ok) {
                alert("Register Berhasil! Silakan Login.");
                onSwitch(); // Pindah ke halaman login
            } else {
                alert(data.message);
            }
        } catch (error) {
            console.error("Error:", error);
        }
    };

    return (
        <div style={{ maxWidth: '400px', margin: '50px auto', padding: '20px', border: '1px solid #ccc', borderRadius: '10px' }}>
            <h2>Daftar Akun Baru</h2>
            <form onSubmit={handleRegister}>
                <div style={{ marginBottom: '10px' }}>
                    <label>Nama Lengkap:</label>
                    <input type="text" value={nama} onChange={(e) => setNama(e.target.value)} style={{ width: '100%', padding: '8px' }} required />
                </div>
                <div style={{ marginBottom: '10px' }}>
                    <label>Email:</label>
                    <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} style={{ width: '100%', padding: '8px' }} required />
                </div>
                <div style={{ marginBottom: '10px' }}>
                    <label>Password:</label>
                    <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} style={{ width: '100%', padding: '8px' }} required />
                </div>
                <button type="submit" style={{ width: '100%', padding: '10px', backgroundColor: '#28a745', color: 'white', border: 'none' }}>
                    Daftar
                </button>
            </form>
            <p style={{ marginTop: '10px', textAlign: 'center' }}>
                Sudah punya akun? <span style={{ color: 'blue', cursor: 'pointer' }} onClick={onSwitch}>Login disini</span>
            </p>
        </div>
    );
};

export default Register;