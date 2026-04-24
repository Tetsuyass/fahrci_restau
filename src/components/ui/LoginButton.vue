<template>
  <button id="login-button" class="login-button">
    <span class="btn-rune">⛧</span>
    Se Connecter
  </button>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Crimson+Text:wght@400;600&display=swap');

.login-button {
  display: flex;
  align-items: center;
  gap: 7px;
  background: #8b0000;
  color: #e8dce4;
  border: 1px solid #c0001a;
  border-radius: 2px;
  font-family: 'Crimson Text', Georgia, serif;
  font-size: 0.95rem;
  letter-spacing: 2px;
  text-transform: uppercase;
  padding: 8px 18px;
  cursor: pointer;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
}
.login-button::before {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.05), transparent);
  transform: translateX(-100%);
  transition: transform 0.4s ease;
}
.login-button:hover {
  background: #c0001a;
  box-shadow: 0 0 18px rgba(192, 0, 26, 0.4);
  transform: translateY(-1px);
}
.login-button:hover::before {
  transform: translateX(100%);
}

.btn-rune {
  font-size: 0.85rem;
  opacity: 0.9;
}
</style>