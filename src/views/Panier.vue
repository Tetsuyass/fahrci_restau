<script>
import { defineComponent, ref, computed, watch } from "vue";
import Navi from "@/components/Navi.vue";
import Footer from "@/components/Footer.vue";
import PanierItem from "@/components/ui/PanierItem.vue";

export default defineComponent({
  components: { Footer, Navi, PanierItem },
  setup() {
    const panier = ref([]);
    const nomClient = ref('');
    const showConfirmation = ref(false);

    const empty = computed(() => panier.value.length === 0);
    const total = computed(() => {
      return panier.value.reduce((sum, item) => sum + (item.prix * item.quantite), 0).toFixed(2);
    });

    const modifierQuantite = (nomPlat, change) => {
      const item = panier.value.find(item => item.nom_plat === nomPlat);
      if (item) {
        item.quantite += change;
        if (item.quantite <= 0) supprimerItem(nomPlat);
      }
      sauvegarderPanier();
    };

    const supprimerItem = (nomPlat) => {
      panier.value = panier.value.filter(item => item.nom_plat !== nomPlat);
      sauvegarderPanier();
    };

    const sauvegarderPanier = () => {
      localStorage.setItem('panier', JSON.stringify(panier.value));
    };

    const finaliserCommande = () => {
      if (!nomClient.value.trim()) {
        alert('Veuillez entrer votre nom');
        return;
      }
      const commande = {
        id: Date.now(),
        nom_client: nomClient.value,
        items: [...panier.value],
        total: parseFloat(total.value),
        date: new Date().toISOString(),
        status: 'en_cours'
      };
      const commandes = JSON.parse(localStorage.getItem('commandes') || '[]');
      commandes.push(commande);
      localStorage.setItem('commandes', JSON.stringify(commandes));
      panier.value = [];
      localStorage.removeItem('panier');
      showConfirmation.value = true;
      nomClient.value = '';
      setTimeout(() => {
        showConfirmation.value = false;
      }, 3000);
    };

    watch(panier, (newPanier) => {
      console.log('Panier mis à jour:', newPanier);
    }, {deep: true});

    return {
      panier, empty, total, nomClient, showConfirmation,
      modifierQuantite, supprimerItem, finaliserCommande
    };
  },
  mounted() {
    const savedPanier = localStorage.getItem('panier');
    if (savedPanier) {
      this.panier = JSON.parse(savedPanier);
    }
  }
});
</script>

<template>
  <Navi/>

  <div class="panier-container">
    <div class="panier-header">
      <div class="header-rune">☽ ⛧ ☾</div>
      <h1>Votre Panier</h1>
      <p>Votre festin macabre vous attend</p>
    </div>

    <div class="confirmation-message" v-if="showConfirmation" :class="{ 'show': showConfirmation }">
      <span>✦</span> Commande invoquée avec succès !
    </div>

    <div v-if="empty" class="panier-vide">
      <div class="panier-vide-content">
        <div class="panier-vide-icon">☠</div>
        <h2>Le panier est vide</h2>
        <p>Laissez les ténèbres guider votre choix</p>
        <router-link to="/menu" class="retour-menu-btn">
          ↳ Voir le menu
        </router-link>
      </div>
    </div>

    <div v-else class="panier-content">
      <div class="panier-items">
        <PanierItem
            v-for="item in panier"
            :key="item.nom_plat"
            :item="item"
            @modifier-quantite="modifierQuantite"
            @supprimer-item="supprimerItem"
        />
      </div>

      <div class="panier-summary">
        <div class="total-section">
          <h3>Total de la commande</h3>
          <div class="total-amount">{{ total }} €</div>
        </div>

        <div class="client-info">
          <label for="nom-client" class="summary-label">Votre nom :</label>
          <input
              id="nom-client"
              v-model="nomClient"
              type="text"
              placeholder="Entrez votre nom"
              class="nom-input"
          />
        </div>

        <button @click="finaliserCommande" class="finaliser-btn">
          Finaliser la commande
        </button>

        <router-link to="/menu" class="continuer-btn">
          Continuer mes achats
        </router-link>
      </div>
    </div>
  </div>

  <Footer/>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=UnifrakturMaguntia&family=Crimson+Text:ital,wght@0,400;0,600;1,400&display=swap');

.panier-container {
  max-width: 1000px;
  margin: 0 auto;
  padding: 30px 20px;
  min-height: calc(100vh - 200px);
}

.panier-header {
  text-align: center;
  margin-bottom: 40px;
  padding: 40px 20px;
  background: linear-gradient(160deg, #150d14 0%, #0f090e 60%, #1a0010 100%);
  border: 1px solid #3d2b35;
  border-radius: 3px;
  position: relative;
  overflow: hidden;
}

.panier-header::before {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(ellipse at 50% 0%, rgba(139, 0, 0, 0.15) 0%, transparent 70%);
  pointer-events: none;
}

.panier-header::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 1px;
  background: linear-gradient(90deg, transparent, #8b0000, transparent);
}

.header-rune {
  color: #8b0000;
  letter-spacing: 6px;
  font-size: 1rem;
  opacity: 0.7;
  margin-bottom: 12px;
}

.panier-header h1 {
  font-family: 'UnifrakturMaguntia', cursive;
  font-size: 2.8rem;
  color: #c8b8c0;
  margin: 0 0 8px;
  text-shadow: 0 0 30px rgba(139, 0, 0, 0.5);
  letter-spacing: 2px;
}

.panier-header p {
  font-family: 'Crimson Text', Georgia, serif;
  font-style: italic;
  color: #7a6070;
  font-size: 1.05rem;
  margin: 0;
}

.confirmation-message {
  position: fixed;
  top: 20px;
  right: 20px;
  background: #110d10;
  color: #c8b8c0;
  padding: 14px 22px;
  border-radius: 2px;
  border: 1px solid #2d5c1a;
  border-left: 3px solid #4a9e2a;
  box-shadow: 0 0 20px rgba(74, 158, 42, 0.2), 0 5px 30px rgba(0, 0, 0, 0.5);
  z-index: 1000;
  transform: translateX(450px);
  transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  font-family: 'Crimson Text', Georgia, serif;
  font-size: 1rem;
  display: flex;
  align-items: center;
  gap: 10px;
}

.confirmation-message span {
  color: #4a9e2a;
}

.confirmation-message.show {
  transform: translateX(0);
}

.panier-vide {
  text-align: center;
  padding: 60px 20px;
}

.panier-vide-content {
  background: #110d10;
  border: 1px solid #3d2b35;
  padding: 50px 40px;
  border-radius: 3px;
  max-width: 380px;
  margin: 0 auto;
}

.panier-vide-icon {
  font-size: 3.5rem;
  color: #3d2b35;
  margin-bottom: 20px;
  display: block;
  animation: flicker 4s ease-in-out infinite;
}

@keyframes flicker {
  0%, 100% {
    opacity: 0.4;
  }
  50% {
    opacity: 0.8;
  }
  48% {
    opacity: 0.3;
  }
}

.panier-vide h2 {
  font-family: 'UnifrakturMaguntia', cursive;
  color: #8b0000;
  font-size: 1.6rem;
  margin: 0 0 10px;
}

.panier-vide p {
  font-family: 'Crimson Text', Georgia, serif;
  color: #7a6070;
  font-style: italic;
  margin: 0 0 28px;
}

.retour-menu-btn {
  display: inline-block;
  background: transparent;
  color: #c8b8c0;
  padding: 11px 28px;
  border: 1px solid #8b0000;
  border-radius: 2px;
  text-decoration: none;
  font-family: 'Crimson Text', Georgia, serif;
  font-size: 1rem;
  letter-spacing: 1px;
  transition: all 0.3s ease;
}

.retour-menu-btn:hover {
  background: #8b0000;
  box-shadow: 0 0 20px rgba(139, 0, 0, 0.3);
  transform: translateY(-1px);
}

.panier-content {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 24px;
}

.panier-items {
  background: #110d10;
  border: 1px solid #3d2b35;
  border-radius: 3px;
  padding: 20px;
}

.panier-summary {
  background: #110d10;
  border: 1px solid #3d2b35;
  border-radius: 3px;
  padding: 24px;
  height: fit-content;
  position: sticky;
  top: 20px;
}

.total-section {
  text-align: center;
  margin-bottom: 24px;
  padding-bottom: 20px;
  border-bottom: 1px solid #3d2b35;
}

.total-section h3 {
  font-family: 'Crimson Text', Georgia, serif;
  color: #7a6070;
  font-size: 0.8rem;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  margin: 0 0 12px;
  font-weight: 600;
}

.total-amount {
  font-family: 'UnifrakturMaguntia', cursive;
  color: #c8b8c0;
  font-size: 2.8rem;
  text-shadow: 0 0 20px rgba(139, 0, 0, 0.3);
}

.summary-label {
  display: block;
  font-family: 'Crimson Text', Georgia, serif;
  color: #7a6070;
  font-size: 0.8rem;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  margin-bottom: 8px;
  font-weight: 600;
}

.client-info {
  margin-bottom: 20px;
}

.nom-input {
  width: 100%;
  background: #0a0608;
  border: 1px solid #3d2b35;
  border-radius: 2px;
  color: #e8dce4;
  font-family: 'Crimson Text', Georgia, serif;
  font-size: 1rem;
  padding: 11px 14px;
  outline: none;
  transition: border-color 0.3s, box-shadow 0.3s;
  box-sizing: border-box;
}

.nom-input::placeholder {
  color: #3d2b35;
}

.nom-input:focus {
  border-color: #8b0000;
  box-shadow: 0 0 12px rgba(139, 0, 0, 0.15);
}

.finaliser-btn {
  width: 100%;
  background: transparent;
  color: #6abf69;
  border: 1px solid #2d5c1a;
  border-radius: 2px;
  font-family: 'Crimson Text', Georgia, serif;
  font-size: 1rem;
  letter-spacing: 1px;
  padding: 14px;
  cursor: pointer;
  margin-bottom: 12px;
  transition: all 0.3s ease;
}

.finaliser-btn:hover {
  background: #1a5c1a;
  color: #c8b8c0;
  border-color: #1a5c1a;
  box-shadow: 0 0 20px rgba(26, 92, 26, 0.25);
  transform: translateY(-1px);
}

.continuer-btn {
  display: block;
  width: 100%;
  background: transparent;
  color: #c8b8c0;
  padding: 12px;
  border: 1px solid #3d2b35;
  border-radius: 2px;
  text-decoration: none;
  font-family: 'Crimson Text', Georgia, serif;
  font-size: 0.95rem;
  text-align: center;
  letter-spacing: 0.5px;
  transition: all 0.3s ease;
  box-sizing: border-box;
}

.continuer-btn:hover {
  border-color: #8b0000;
  color: #e8dce4;
  box-shadow: 0 0 12px rgba(139, 0, 0, 0.15);
}

@media (max-width: 768px) {
  .panier-content {
    grid-template-columns: 1fr;
  }

  .panier-summary {
    position: static;
  }

  .panier-header h1 {
    font-size: 2.1rem;
  }
}
</style>