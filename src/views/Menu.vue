<script>
import {defineComponent, ref} from "vue";
import Navi from "@/components/Navi.vue";
import Footer from "@/components/Footer.vue";
import PlatItem from "@/components/ui/PlatItem.vue";
import {menu} from "@/store/menu.js";

export default defineComponent({
  components: {Footer, Navi, PlatItem},
  setup() {
    const panier = ref([]);
    const showToast = ref(false);
    const toastMessage = ref('');

    const ajouterAuPanier = (plat) => {
      const existingItem = panier.value.find(item => item.nom_plat === plat.nom_plat);
      if (existingItem) {
        existingItem.quantite += 1;
      } else {
        panier.value.push({ ...plat, quantite: 1 });
      }
      toastMessage.value = `${plat.nom_plat} ajouté au panier !`;
      showToast.value = true;
      setTimeout(() => { showToast.value = false; }, 3000);
      localStorage.setItem('panier', JSON.stringify(panier.value));
    };

    return { menu, panier, ajouterAuPanier, showToast, toastMessage };
  },
  mounted() {
    const savedPanier = localStorage.getItem('panier');
    if (savedPanier) { this.panier = JSON.parse(savedPanier); }
  }
})
</script>

<template>
  <Navi />

  <div class="menu-container">
    <div class="menu-header">
      <div class="header-sigil">⛧</div>
      <h1>Notre Menu Coréen</h1>
      <p>Des saveurs venues des ténèbres de Séoul</p>
      <div class="header-sigil">⛧</div>
    </div>

    <div class="toast" v-if="showToast" :class="{ 'show': showToast }">
      <span class="toast-icon">☠</span>
      {{ toastMessage }}
    </div>

    <div class="plats-grid">
      <PlatItem
          v-for="plat in menu"
          :key="plat.nom_plat"
          :plat="plat"
          @festoyons="ajouterAuPanier"
      >
        <template #victuaille>
          <div class="special-offer" v-if="plat.badges.includes('best-seller')">
            ✦ Meilleure Vente ✦
          </div>
        </template>
      </PlatItem>
    </div>
  </div>

  <Footer />
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=UnifrakturMaguntia&family=Crimson+Text:ital,wght@0,400;0,600;1,400&display=swap');

.menu-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 30px 20px;
  min-height: calc(100vh - 200px);
}

.menu-header {
  text-align: center;
  margin-bottom: 50px;
  padding: 40px 20px;
  background: linear-gradient(160deg, #150d14 0%, #0f090e 60%, #1a0010 100%);
  border: 1px solid #3d2b35;
  border-radius: 3px;
  position: relative;
  overflow: hidden;
}
.menu-header::before {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(ellipse at 50% 0%, rgba(139,0,0,0.15) 0%, transparent 70%);
  pointer-events: none;
}
.menu-header::after {
  content: '';
  position: absolute;
  bottom: 0; left: 0; right: 0;
  height: 1px;
  background: linear-gradient(90deg, transparent, #8b0000, transparent);
}

.header-sigil {
  color: #8b0000;
  font-size: 1.4rem;
  opacity: 0.6;
  letter-spacing: 4px;
  margin-bottom: 10px;
}

.menu-header h1 {
  font-family: 'UnifrakturMaguntia', cursive;
  font-size: 3rem;
  margin: 10px 0 8px;
  color: #c8b8c0;
  text-shadow: 0 0 30px rgba(139,0,0,0.5), 0 2px 4px rgba(0,0,0,0.8);
  letter-spacing: 3px;
}

.menu-header p {
  font-family: 'Crimson Text', Georgia, serif;
  font-size: 1.1rem;
  color: #7a6070;
  font-style: italic;
  margin: 0;
}

.plats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
  gap: 24px;
  padding: 10px 0;
}

.toast {
  position: fixed;
  top: 20px;
  right: 20px;
  background: linear-gradient(135deg, #150d14, #200a18);
  color: #c8b8c0;
  padding: 14px 22px;
  border-radius: 2px;
  border: 1px solid #8b0000;
  border-left: 3px solid #c0001a;
  box-shadow: 0 0 20px rgba(139, 0, 0, 0.3), 0 5px 30px rgba(0,0,0,0.5);
  z-index: 1000;
  transform: translateX(450px);
  transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  font-family: 'Crimson Text', Georgia, serif;
  font-size: 1rem;
  display: flex;
  align-items: center;
  gap: 10px;
}
.toast.show { transform: translateX(0); }
.toast-icon { color: #8b0000; font-size: 1.2rem; }

.special-offer {
  background: linear-gradient(135deg, #2d0a2e, #3d1040);
  color: #c8b8c0;
  padding: 8px 15px;
  border-radius: 2px;
  text-align: center;
  font-family: 'Crimson Text', Georgia, serif;
  font-size: 0.9rem;
  letter-spacing: 3px;
  text-transform: uppercase;
  margin-top: 10px;
  border: 1px solid rgba(123, 45, 139, 0.5);
  animation: shimmer 3s ease-in-out infinite;
}

@keyframes shimmer {
  0%, 100% { box-shadow: 0 0 8px rgba(123, 45, 139, 0.2); }
  50% { box-shadow: 0 0 16px rgba(123, 45, 139, 0.5); }
}

@media (max-width: 768px) {
  .plats-grid { grid-template-columns: 1fr; }
  .menu-header h1 { font-size: 2.2rem; }
}
</style>