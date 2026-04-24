<script>
import {defineComponent} from "vue";
import Navi from "@/components/Navi.vue";
import Footer from "@/components/Footer.vue";

export default defineComponent({
  components: {Footer, Navi}
})
</script>

<template>
  <Navi />

  <div class="notfound-wrapper">
    <div class="candles">
      <div class="candle" v-for="i in 5" :key="i"></div>
    </div>

    <div class="notfound-content">
      <div class="skull-icon">☠</div>
      <div class="error-code">404</div>
      <div class="rune-divider">⛧ ✦ ⛧</div>
      <h1 class="notfound-title">Page Perdue</h1>
      <p class="notfound-desc">
        Cette page a été engloutie par les ténèbres.<br>
        Elle n'existe plus dans ce plan d'existence.
      </p>
      <router-link to="/" class="home-link">
        ↩ Retourner à la lumière
      </router-link>
    </div>

    <div class="fog"></div>
  </div>

  <Footer />
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=UnifrakturMaguntia&family=Crimson+Text:ital,wght@0,400;0,600;1,400&display=swap');

.notfound-wrapper {
  min-height: calc(100vh - 200px);
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
  background-color: #0a0608;
}

.candles {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  display: flex;
  justify-content: space-around;
  padding: 0 60px;
  pointer-events: none;
}

.candle {
  width: 3px;
  height: 80px;
  background: linear-gradient(to bottom, #ff8c00 0%, #8b4500 40%, #3d2010 100%);
  border-radius: 2px;
  position: relative;
  opacity: 0.3;
}
.candle::before {
  content: '';
  position: absolute;
  top: -12px;
  left: 50%;
  transform: translateX(-50%);
  width: 8px;
  height: 12px;
  background: radial-gradient(ellipse at 50% 100%, #ff4500, #ff8c00 50%, transparent 100%);
  border-radius: 50% 50% 30% 30%;
  animation: flicker-candle 2s ease-in-out infinite;
}
.candle:nth-child(2) .candle::before { animation-delay: 0.4s; }
.candle:nth-child(3) { height: 55px; }
.candle:nth-child(4) { height: 95px; }
.candle:nth-child(5) { height: 40px; }

@keyframes flicker-candle {
  0%, 100% { transform: translateX(-50%) scaleX(1); opacity: 0.9; }
  50% { transform: translateX(-50%) scaleX(0.85) scaleY(1.1); opacity: 0.7; }
}

.fog {
  position: absolute;
  bottom: 0;
  left: -50%;
  right: -50%;
  height: 120px;
  background: radial-gradient(ellipse at 50% 100%, rgba(45, 10, 46, 0.4) 0%, transparent 70%);
  animation: drift 8s ease-in-out infinite;
  pointer-events: none;
}
@keyframes drift {
  0%, 100% { transform: translateX(0); }
  50% { transform: translateX(4%); }
}

.notfound-content {
  position: relative;
  z-index: 10;
  text-align: center;
  padding: 60px 40px;
  background: linear-gradient(160deg, #150d14 0%, #0f090e 100%);
  border: 1px solid #3d2b35;
  border-radius: 3px;
  max-width: 520px;
  width: 90%;
  box-shadow:
      0 0 60px rgba(139, 0, 0, 0.1),
      0 20px 80px rgba(0,0,0,0.6),
      inset 0 1px 0 rgba(200, 184, 192, 0.04);
}

.skull-icon {
  font-size: 3rem;
  color: #3d2b35;
  animation: float 4s ease-in-out infinite;
  display: block;
  margin-bottom: 10px;
}
@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-8px); }
}

.error-code {
  font-family: 'UnifrakturMaguntia', cursive;
  font-size: 7rem;
  color: #8b0000;
  line-height: 1;
  text-shadow:
      0 0 40px rgba(139, 0, 0, 0.6),
      0 0 80px rgba(139, 0, 0, 0.2);
  margin-bottom: 10px;
  animation: pulse-glow 3s ease-in-out infinite;
}
@keyframes pulse-glow {
  0%, 100% { text-shadow: 0 0 40px rgba(139,0,0,0.6), 0 0 80px rgba(139,0,0,0.2); }
  50% { text-shadow: 0 0 60px rgba(192,0,26,0.8), 0 0 120px rgba(139,0,0,0.3); }
}

.rune-divider {
  color: #8b0000;
  letter-spacing: 8px;
  font-size: 0.9rem;
  opacity: 0.6;
  margin: 10px 0 16px;
}

.notfound-title {
  font-family: 'UnifrakturMaguntia', cursive;
  font-size: 2.4rem;
  color: #c8b8c0;
  margin: 0 0 16px;
  letter-spacing: 3px;
  text-shadow: 0 0 20px rgba(139,0,0,0.3);
}

.notfound-desc {
  font-family: 'Crimson Text', Georgia, serif;
  color: #7a6070;
  font-size: 1.05rem;
  font-style: italic;
  line-height: 1.8;
  margin: 0 0 32px;
}

.home-link {
  display: inline-block;
  color: #c8b8c0;
  border: 1px solid #3d2b35;
  padding: 12px 30px;
  border-radius: 2px;
  text-decoration: none;
  font-family: 'Crimson Text', Georgia, serif;
  font-size: 1rem;
  letter-spacing: 1px;
  transition: all 0.3s ease;
}
.home-link:hover {
  border-color: #8b0000;
  color: #e8dce4;
  box-shadow: 0 0 20px rgba(139, 0, 0, 0.2);
  background: rgba(139, 0, 0, 0.08);
  transform: translateY(-1px);
}
</style>