<template>
  <section class="description-section">
    <div class="description-inner">
      <div class="desc-rune">⛧ ✦ ⛧</div>
      <h2 class="description-title">FAHRCI</h2>
      <div class="desc-divider"></div>
      <p class="description-body">
        Bienvenue dans notre repaire de street food coréenne où le sérieux est interdit à l'entrée (mais pas la faim 😏).
        <br><br>Ici, les nouilles dansent, les sauces sont un peu dramatiques, et chaque bouchée te regarde droit dans l'âme en te disant : <em>"t'étais pas prêt."</em> Nos tteokbokki sont légèrement trop épicés (exprès), notre poulet frit croustille comme s'il avait quelque chose à prouver, et nos corn dogs ont clairement décidé de voler la vedette.
        <br><br>Le chef ? On n'est pas sûrs qu'il dorme. On l'a déjà surpris en train de parler à un kimchi comme si c'était un vieil ami. Résultat : des plats qui ont du caractère, du piquant, et parfois une petite crise existentielle.
        <br><br>Que tu viennes pour grignoter ou pour te battre avec des baguettes contre un bol de ramyeon trop chaud, une chose est sûre : tu repartiras heureux… ou en sueur. Parfois les deux.
        <br><br><em>Bref, viens. On a du fromage qui fond, du piment qui attaque, et zéro respect pour ton régime.</em>
      </p>
      <div class="desc-divider"></div>
      <div class="desc-rune bottom">☽ ☾</div>
    </div>
  </section>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=UnifrakturMaguntia&family=Crimson+Text:ital,wght@0,400;0,600;1,400&display=swap');

.description-section {
  background: #0a0608;
  padding: 64px 20px;
  position: relative;
}

.description-section::before {
  content: '';
  position: absolute;
  inset: 0;
  background:
      radial-gradient(ellipse at 20% 50%, rgba(139,0,0,0.05) 0%, transparent 50%),
      radial-gradient(ellipse at 80% 50%, rgba(45,10,46,0.07) 0%, transparent 50%);
  pointer-events: none;
}

.description-inner {
  position: relative;
  z-index: 1;
  max-width: 760px;
  margin: 0 auto;
  text-align: center;
}

.desc-rune {
  color: #8b0000;
  letter-spacing: 10px;
  font-size: 0.85rem;
  opacity: 0.5;
  margin-bottom: 18px;
}
.desc-rune.bottom {
  margin-top: 18px;
  margin-bottom: 0;
  letter-spacing: 16px;
  opacity: 0.3;
}

.description-title {
  font-family: 'UnifrakturMaguntia', cursive;
  font-size: 3rem;
  color: #c8b8c0;
  margin: 0 0 4px;
  letter-spacing: 5px;
  text-shadow: 0 0 30px rgba(139,0,0,0.45);
}

.desc-divider {
  width: 60px;
  height: 1px;
  background: linear-gradient(90deg, transparent, #8b0000, transparent);
  margin: 22px auto;
}

.description-body {
  font-family: 'Crimson Text', Georgia, serif;
  color: #a08898;
  font-size: 1.05rem;
  line-height: 1.95;
  text-align: left;
  margin: 0;
  background: #110d10;
  border: 1px solid #1a1018;
  border-left: 3px solid #3d2b35;
  border-radius: 2px;
  padding: 28px 32px;
}

.description-body em {
  color: #c8b8c0;
  font-style: italic;
}

@media (max-width: 768px) {
  .description-title { font-size: 2.2rem; }
  .description-body { padding: 20px 18px; font-size: 1rem; }
}
</style>