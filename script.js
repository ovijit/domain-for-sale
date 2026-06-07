* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: Arial, sans-serif;
  background: linear-gradient(135deg, #111827, #1f2937);
  color: white;
  min-height: 100vh;
}

.container {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.card {
  max-width: 650px;
  width: 100%;
  background: rgba(255, 255, 255, 0.08);
  padding: 45px;
  border-radius: 24px;
  text-align: center;
  box-shadow: 0 20px 50px rgba(0,0,0,0.4);
}

.badge {
  display: inline-block;
  background: #facc15;
  color: #111827;
  padding: 8px 16px;
  border-radius: 999px;
  font-weight: bold;
  margin-bottom: 25px;
}

h1 {
  font-size: 56px;
  margin-bottom: 15px;
}

.subtitle {
  font-size: 20px;
  color: #d1d5db;
  margin-bottom: 30px;
}

.price-box {
  background: rgba(255,255,255,0.1);
  padding: 25px;
  border-radius: 18px;
  margin-bottom: 30px;
}

.price-box p {
  color: #d1d5db;
}

.price-box h2 {
  font-size: 40px;
  margin: 10px 0;
}

.price-box span {
  color: #9ca3af;
}

.buttons {
  display: flex;
  gap: 15px;
  justify-content: center;
  flex-wrap: wrap;
  margin-bottom: 25px;
}

.btn {
  text-decoration: none;
  padding: 14px 24px;
  border-radius: 12px;
  font-weight: bold;
}

.primary {
  background: #facc15;
  color: #111827;
}

.secondary {
  border: 1px solid #facc15;
  color: #facc15;
}

.small {
  font-size: 14px;
  color: #9ca3af;
}