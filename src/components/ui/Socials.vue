<template>
  <div class="socials">
    <p class="socials-label">Rejoignez le cercle</p>
    <div class="socials-links">
      <a href="#" class="social-link" aria-label="Instagram">
        <svg class="social-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
          <circle cx="12" cy="12" r="5"/>
          <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none"/>
        </svg>
      </a>
      <a href="#" class="social-link" aria-label="TikTok">
        <svg class="social-icon" viewBox="0 0 24 24" fill="currentColor">
          <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V9.04a8.16 8.16 0 004.78 1.52V7.12a4.85 4.85 0 01-1.01-.43z"/>
        </svg>
      </a>
      <a href="#" class="social-link" aria-label="Facebook">
        <svg class="social-icon" viewBox="0 0 24 24" fill="currentColor">
          <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/>
        </svg>
      </a>
    </div>
  </div>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Crimson+Text:ital,wght@0,400;0,600;1,400&display=swap');

.socials {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
  margin: 20px 0;
}

.socials-label {
  font-family: 'Crimson Text', Georgia, serif;
  font-style: italic;
  color: #7a6070;
  font-size: 0.8rem;
  letter-spacing: 2px;
  text-transform: uppercase;
  margin: 0;
  opacity: 0.7;
}

.socials-links {
  display: flex;
  gap: 14px;
  align-items: center;
}

.social-link {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  border: 1px solid #3d2b35;
  border-radius: 2px;
  color: #7a6070;
  text-decoration: none;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
}
.social-link::before {
  content: '';
  position: absolute;
  inset: 0;
  background: rgba(139, 0, 0, 0.08);
  opacity: 0;
  transition: opacity 0.3s;
}
.social-link:hover {
  border-color: #8b0000;
  color: #c8b8c0;
  box-shadow: 0 0 12px rgba(139,0,0,0.25);
}
.social-link:hover::before { opacity: 1; }

.social-icon {
  width: 17px;
  height: 17px;
}
</style>