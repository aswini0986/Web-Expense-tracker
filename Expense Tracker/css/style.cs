/* General Reset */
* { margin:0; padding:0; box-sizing:border-box; font-family:'Inter',sans-serif; }
body { background:#eef2f7; color:#1e2a3a; }
a { text-decoration:none; color:inherit; }
.app-container { display:flex; flex-direction:column; min-height:100vh; }
.top-nav { background:#7DA2C9; padding:1rem; border-radius:0 0 1rem 1rem; display:flex; justify-content:center; }
.nav-menu { display:flex; gap:1rem; }
.nav-link { color:white; padding:.5rem 1rem; border-radius:1rem; transition:0.2s; }
.nav-link.active, .nav-link:hover { background:#6C8CD5; }
.main-content { flex:1; padding:2rem; }
.card { background:#E6ECF5; border-radius:1rem; padding:1rem; margin-bottom:1rem; box-shadow:0 10px 20px rgba(0,0,0,0.1); }
.card h3 { margin-bottom:.5rem; }
.auth-container { min-height:100vh; display:flex; justify-content:center; align-items:center; }
.auth-card { background:white; padding:2rem; border-radius:1.8rem; width:300px; text-align:center; }
.auth-card input, .auth-card button { width:100%; margin-bottom:1rem; padding:.8rem; border-radius:1rem; border:1px solid #ccd7e4; }
.auth-card button { background:#6C8CD5; color:white; font-weight:bold; cursor:pointer; border:none; }
.message { font-size:.9rem; margin-top:.5rem; }
.success { color:#6fcf97; }
.error { color:#f28482; }
input.summary-input { padding:.5rem; width:100%; border-radius:.5rem; border:1px solid #ccd7e4; }body {
  margin: 0;
  font-family: 'Inter', sans-serif;
  background: #eef2f7;
}

.auth-container {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 2rem;
}

.dual-forms {
  display: flex;
  flex-wrap: wrap;
  gap: 2rem;
  justify-content: center;
  max-width: 1000px;
  width: 100%;
}

.auth-card {
  flex: 1;
  min-width: 280px;
  background: rgba(255, 255, 255, 0.85);
  border-radius: 1.5rem;
  padding: 2rem;
  border: 1px solid rgba(0,0,0,0.1);
  box-shadow: 0 15px 30px -10px rgba(0,0,0,0.2);
}

.auth-card h2 {
  text-align: center;
  margin-bottom: 1.5rem;
}

.auth-card input, .auth-card button {
  width: 100%;
  margin-bottom: 1rem;
  padding: 0.8rem;
  border-radius: 1rem;
  border: 1px solid #3a4a55;
  font-size: 1rem;
}

.auth-card button {
  background: linear-gradient(135deg, #2c7da0, #1f6e8c);
  color: white;
  border: none;
  cursor: pointer;
  font-weight: bold;
}

.auth-card button:hover { transform: scale(0.98); }

.message { text-align: center; margin-top: 0.5rem; font-size: 0.9rem; }
.message.success { color: #6fcf97; }
.message.error { color: #f28482; }

.note { font-size: 0.8rem; text-align: center; margin-top: 0.5rem; opacity: 0.7; }