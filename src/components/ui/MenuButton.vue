<template>
  <button id="menu-button" class="menu-button">
    <span class="btn-rune">☽</span>
    Menu
  </button>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Crimson+Text:wght@400;600&display=swap');

.menu-button {
  display: flex;
  align-items: center;
  gap: 7px;
  background: transparent;
  color: #c8b8c0;
  border: 1px solid #3d2b35;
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
.menu-button::before {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, transparent, rgba(139,0,0,0.08), transparent);
  transform: translateX(-100%);
  transition: transform 0.4s ease;
}
.menu-button:hover {
  border-color: #8b0000;
  color: #e8dce4;
  box-shadow: 0 0 14px rgba(139, 0, 0, 0.25);
}
.menu-button:hover::before {
  transform: translateX(100%);
}

.btn-rune {
  color: #8b0000;
  font-size: 0.85rem;
  opacity: 0.8;
}
</style>