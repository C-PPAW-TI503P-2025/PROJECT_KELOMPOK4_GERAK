const handleLogin = async (e) => {
    e.preventDefault();
    try {
        const response = await fetch('http://localhost:3000/api/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });
        
        const data = await response.json();
        
        if (response.ok) {
            alert("Login Berhasil! Sistem Aktif (STANDBY)");
            onLoginSuccess(data.user); // Kirim data ke App.js
        } else {
            alert(data.message);
        }
    } catch (error) {
        alert("Server mati atau koneksi gagal!");
    }
};