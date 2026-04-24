<template>
  <footer>
    <div class="footer-content">
      <h2 class="footer-title">
        <span class="korean-symbol">🥢</span>
        FAHRCI Restaurant
        <span class="korean-symbol">🍜</span>
      </h2>
      
      <p class="footer-text">
        Découvrez l'authentique cuisine coréenne<br>
        avec des saveurs uniques et traditionnelles
      </p>
      
      <div class="footer-divider"></div>
      
      <div class="footer-links">
        <a href="#" class="footer-link">Politique de confidentialité</a>
        <a href="#" class="footer-link">Traitement des données</a>
        <a href="#" class="footer-link">Contact</a>
      </div>
      
      <div class="footer-copyright">
        &copy; Auteurs : Thibaut MINARD, Vincent HOEBLER, Nikola TODOROVIC, Ismael DIALLO.<br>
        Tous droits réservés.
      </div>
    </div>
  </footer>
</template>

<!-- Penser à ajouter les socials -->

<style scoped>
/* Korean-inspired footer styling */
footer {
  background: linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%);
  color: white;
  padding: 40px 20px;
  text-align: center;
  border-top: 4px solid #d32f2f;
  position: relative;
  overflow: hidden;
}

/* Korean pattern overlay */
footer::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-image: 
    repeating-linear-gradient(45deg, transparent, transparent 20px, rgba(211, 47, 47, 0.03) 20px, rgba(211, 47, 47, 0.03) 40px),
    repeating-linear-gradient(-45deg, transparent, transparent 20px, rgba(255, 255, 255, 0.02) 20px, rgba(255, 255, 255, 0.02) 40px);
  pointer-events: none;
}

.footer-content {
  position: relative;
  z-index: 1;
  max-width: 1200px;
  margin: 0 auto;
}

.footer-title {
  color: #d32f2f;
  font-size: 1.8rem;
  font-weight: bold;
  margin: 0 0 20px 0;
  text-shadow: 2px 2px 4px rgba(0,0,0,0.5);
  font-family: 'Arial', sans-serif;
  letter-spacing: 1px;
}

.footer-text {
  color: #ccc;
  font-size: 1rem;
  margin: 10px 0;
  line-height: 1.6;
}

.footer-links {
  margin: 30px 0;
  display: flex;
  justify-content: center;
  gap: 30px;
  flex-wrap: wrap;
}

.footer-link {
  color: #ff6b6b;
  text-decoration: none;
  font-weight: bold;
  transition: all 0.3s ease;
  padding: 8px 16px;
  border-radius: 20px;
  background: rgba(255, 107, 107, 0.1);
  border: 1px solid rgba(255, 107, 107, 0.3);
}

.footer-link:hover {
  background: rgba(255, 107, 107, 0.2);
  transform: translateY(-2px);
  box-shadow: 0 4px 15px rgba(255, 107, 107, 0.3);
}

.footer-divider {
  width: 100px;
  height: 3px;
  background: linear-gradient(90deg, transparent, #d32f2f, transparent);
  margin: 30px auto;
  border-radius: 2px;
}

.footer-copyright {
  color: #888;
  font-size: 0.9rem;
  margin: 20px 0 0 0;
  padding-top: 20px;
  border-top: 1px solid #444;
}

/* Korean decorative elements */
.korean-symbol {
  display: inline-block;
  color: #d32f2f;
  font-size: 1.2rem;
  margin: 0 10px;
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0% { opacity: 0.6; transform: scale(1); }
  50% { opacity: 1; transform: scale(1.1); }
  100% { opacity: 0.6; transform: scale(1); }
}

/* Responsive design */
@media (max-width: 768px) {
  .footer-title {
    font-size: 1.5rem;
  }
  
  .footer-links {
    flex-direction: column;
    align-items: center;
    gap: 15px;
  }
  
  .footer-text {
    font-size: 0.9rem;
  }
}
</style>