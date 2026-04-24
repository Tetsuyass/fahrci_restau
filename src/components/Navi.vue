<script>
import {defineComponent} from "vue";
import MenuButton from "@/components/ui/MenuButton.vue";
import LoginButton from "@/components/ui/LoginButton.vue";
import PanierButton from "@/components/ui/PanierButton.vue";
import LogoutButton from "@/components/ui/LogoutButton.vue";
import { isLoggedIn } from "@/store/auth.js"

export default defineComponent({
  components: { LoginButton, MenuButton, PanierButton, LogoutButton },
  setup() {
    return { isLoggedIn };
  }
});
</script>

<template>
  <nav class="navi">
    <div class="navi-left">
      <router-link to="/" class="logo-link">
        <img src="@/assets/frieren_chat.jpg" alt="logo_restaurant" class="logo-img">
      </router-link>
      <h1 class="navi-brand">FAHRCI</h1>
    </div>

    <div class="navi-right">
      <router-link to="/menu" class="navi-link"><MenuButton /></router-link>
      <router-link to="/panier" class="navi-link"><PanierButton /></router-link>
      <router-link to="/login" v-if="isLoggedIn===false" class="navi-link"><LoginButton /></router-link>
      <LogoutButton v-if="isLoggedIn===true" />
    </div>
  </nav>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=UnifrakturMaguntia&family=Crimson+Text:ital,wght@0,400;0,600;1,400&display=swap');

.navi {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 32px;
  height: 68px;
  background: #0a0608;
  border-bottom: 1px solid #3d2b35;
  position: relative;
  z-index: 100;
}

/* Subtle blood-red glow line at bottom */
.navi::after {
  content: '';
  position: absolute;
  bottom: 0; left: 0; right: 0;
  height: 1px;
  background: linear-gradient(90deg, transparent 0%, #8b0000 30%, #c0001a 50%, #8b0000 70%, transparent 100%);
  opacity: 0.6;
}

.navi-left {
  display: flex;
  align-items: center;
  gap: 14px;
}

.logo-link {
  display: flex;
  align-items: center;
}

.logo-img {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  border: 1px solid #8b0000;
  object-fit: cover;
  filter: grayscale(40%) contrast(1.1);
  box-shadow: 0 0 12px rgba(139, 0, 0, 0.4);
  transition: all 0.4s ease;
}
.logo-img:hover {
  filter: grayscale(0%) contrast(1.1);
  box-shadow: 0 0 22px rgba(192, 0, 26, 0.5);
  transform: rotate(-5deg) scale(1.05);
}

.navi-brand {
  font-family: 'UnifrakturMaguntia', cursive;
  font-size: 1.8rem;
  color: #c8b8c0;
  letter-spacing: 4px;
  text-shadow: 0 0 18px rgba(139, 0, 0, 0.5);
  user-select: none;
}

.navi-right {
  display: flex;
  align-items: center;
  gap: 12px;
}

.navi-link {
  text-decoration: none;
}

@media (max-width: 768px) {
  .navi { padding: 0 16px; height: 58px; }
  .navi-brand { font-size: 1.3rem; }
  .logo-img { width: 36px; height: 36px; }
}
</style>