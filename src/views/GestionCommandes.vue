<script>
import { defineComponent, ref, computed, onMounted } from "vue";
import Navi from "@/components/Navi.vue";
import Footer from "@/components/Footer.vue";

export default defineComponent({
  name: "GestionCommandes",
  components: { Footer, Navi },
  setup() {
    const commandes = ref([]);
    const filterStatus = ref('toutes');

    const commandesFiltrees = computed(() => {
      if (filterStatus.value === 'toutes') return commandes.value;
      return commandes.value.filter(cmd => cmd.status === filterStatus.value);
    });

    const marquerCommePret = (commandeId) => {
      const commande = commandes.value.find(cmd => cmd.id === commandeId);
      if (commande) {
        commande.status = 'pret';
        sauvegarderCommandes();
      }
    };

    const supprimerCommande = (commandeId) => {
      commandes.value = commandes.value.filter(cmd => cmd.id !== commandeId);
      sauvegarderCommandes();
    };

    const sauvegarderCommandes = () => {
      localStorage.setItem('commandes', JSON.stringify(commandes.value));
    };

    const formaterDate = (dateString) => {
      const date = new Date(dateString);
      return date.toLocaleString('fr-FR', {
        day: '2-digit', month: '2-digit', year: 'numeric',
        hour: '2-digit', minute: '2-digit'
      });
    };

    const getStatusColor = (status) => {
      switch (status) {
        case 'en_cours':
          return '#8b4500';
        case 'pret':
          return '#1a5c1a';
        default:
          return '#3d2b35';
      }
    };

    const getStatusText = (status) => {
      switch (status) {
        case 'en_cours':
          return 'En cours';
        case 'pret':
          return 'Prêt';
        default:
          return 'Inconnu';
      }
    };

    onMounted(() => {
      const savedCommandes = localStorage.getItem('commandes');
      if (savedCommandes) commandes.value = JSON.parse(savedCommandes);
    });

    return {
      commandes, commandesFiltrees, filterStatus,
      marquerCommePret, supprimerCommande,
      formaterDate, getStatusColor, getStatusText
    };
  }
});
</script>

<template>
  <Navi/>

  <div class="gestion-container">
    <div class="gestion-header">
      <div class="header-rune">⚔ ⛧ ⚔</div>
      <h1>Gestion des Commandes</h1>
      <p>Administrez les âmes de votre établissement</p>
    </div>

    <div class="filter-section">
      <label for="filter-status" class="filter-label">Filtrer par statut :</label>
      <select id="filter-status" v-model="filterStatus" class="filter-select">
        <option value="toutes">Toutes les commandes</option>
        <option value="en_cours">En cours</option>
        <option value="pret">Prêtes</option>
      </select>
    </div>

    <div v-if="commandesFiltrees.length === 0" class="no-commandes">
      <div class="no-commandes-content">
        <div class="no-commandes-icon">☠</div>
        <h2>Aucune commande trouvée</h2>
        <p>{{
            filterStatus === 'toutes' ? 'Le néant règne ici' : `Aucune commande ${filterStatus === 'en_cours' ? 'en cours' : 'prête'}`
          }}</p>
      </div>
    </div>

    <div v-else class="commandes-list">
      <div
          v-for="commande in commandesFiltrees"
          :key="commande.id"
          class="commande-card"
      >
        <div class="commande-header">
          <div class="commande-info">
            <h3>Commande <span class="cmd-id">#{{ commande.id }}</span></h3>
            <p class="client-nom">↳ {{ commande.nom_client }}</p>
            <p class="commande-date">{{ formaterDate(commande.date) }}</p>
          </div>
          <div class="commande-status">
            <span
                class="status-badge"
                :style="{ backgroundColor: getStatusColor(commande.status) }"
            >
              {{ getStatusText(commande.status) }}
            </span>
          </div>
        </div>

        <div class="commande-items">
          <h4>Articles invoqués :</h4>
          <div class="items-list">
            <div
                v-for="item in commande.items"
                :key="item.nom_plat"
                class="item-row"
            >
              <span class="item-nom">{{ item.nom_plat }}</span>
              <span class="item-quantite">×{{ item.quantite }}</span>
              <span class="item-prix">{{ (item.prix * item.quantite).toFixed(2) }} €</span>
            </div>
          </div>
        </div>

        <div class="commande-footer">
          <div class="commande-total">
            <strong>Total : {{ commande.total.toFixed(2) }} €</strong>
          </div>
          <div class="commande-actions">
            <button
                v-if="commande.status === 'en_cours'"
                @click="marquerCommePret(commande.id)"
                class="action-btn pret-btn"
            >
              ✓ Marquer comme prêt
            </button>
            <button
                @click="supprimerCommande(commande.id)"
                class="action-btn supprimer-btn"
            >
              ✕ Supprimer
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>

  <Footer/>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=UnifrakturMaguntia&family=Crimson+Text:ital,wght@0,400;0,600;1,400&display=swap');

.gestion-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 30px 20px;
  min-height: calc(100vh - 200px);
}

.gestion-header {
  text-align: center;
  margin-bottom: 40px;
  padding: 40px 20px;
  background: linear-gradient(160deg, #150d14 0%, #0f090e 60%, #1a0010 100%);
  border: 1px solid #3d2b35;
  border-radius: 3px;
  position: relative;
  overflow: hidden;
}

.gestion-header::before {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(ellipse at 50% 0%, rgba(139, 0, 0, 0.15) 0%, transparent 70%);
  pointer-events: none;
}

.gestion-header::after {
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

.gestion-header h1 {
  font-family: 'UnifrakturMaguntia', cursive;
  font-size: 2.8rem;
  color: #c8b8c0;
  margin: 0 0 8px;
  text-shadow: 0 0 30px rgba(139, 0, 0, 0.5);
  letter-spacing: 2px;
}

.gestion-header p {
  font-family: 'Crimson Text', Georgia, serif;
  font-style: italic;
  color: #7a6070;
  font-size: 1.05rem;
  margin: 0;
}

.filter-section {
  background: #110d10;
  border: 1px solid #3d2b35;
  padding: 18px 24px;
  border-radius: 3px;
  margin-bottom: 28px;
  display: flex;
  align-items: center;
  gap: 16px;
}

.filter-label {
  font-family: 'Crimson Text', Georgia, serif;
  color: #c8b8c0;
  font-size: 0.85rem;
  letter-spacing: 1px;
  text-transform: uppercase;
  white-space: nowrap;
}

.filter-select {
  background: #0a0608;
  border: 1px solid #3d2b35;
  border-radius: 2px;
  color: #c8b8c0;
  font-family: 'Crimson Text', Georgia, serif;
  font-size: 1rem;
  padding: 8px 14px;
  cursor: pointer;
  outline: none;
  transition: border-color 0.3s;
}

.filter-select:focus {
  border-color: #8b0000;
}

.no-commandes {
  text-align: center;
  padding: 60px 20px;
}

.no-commandes-content {
  background: #110d10;
  border: 1px solid #3d2b35;
  padding: 50px 40px;
  border-radius: 3px;
  max-width: 380px;
  margin: 0 auto;
}

.no-commandes-icon {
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
  52% {
    opacity: 0.8;
  }
}

.no-commandes h2 {
  font-family: 'UnifrakturMaguntia', cursive;
  color: #8b0000;
  font-size: 1.6rem;
  margin: 0 0 10px;
}

.no-commandes p {
  font-family: 'Crimson Text', Georgia, serif;
  color: #7a6070;
  font-style: italic;
  margin: 0;
}

.commandes-list {
  display: grid;
  gap: 20px;
}

.commande-card {
  background: #110d10;
  border: 1px solid #3d2b35;
  border-left: 3px solid #8b0000;
  border-radius: 3px;
  padding: 24px;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
}

.commande-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 1px;
  background: linear-gradient(90deg, #8b0000, transparent);
  opacity: 0;
  transition: opacity 0.3s;
}

.commande-card:hover {
  border-color: #8b0000;
  box-shadow: 0 0 20px rgba(139, 0, 0, 0.1), 0 5px 25px rgba(0, 0, 0, 0.4);
  transform: translateY(-2px);
}

.commande-card:hover::before {
  opacity: 1;
}

.commande-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 20px;
  padding-bottom: 16px;
  border-bottom: 1px solid #1a1018;
}

.commande-info h3 {
  font-family: 'Crimson Text', Georgia, serif;
  color: #c8b8c0;
  font-size: 1.15rem;
  margin: 0 0 6px;
  font-weight: 600;
}

.cmd-id {
  color: #8b0000;
}

.client-nom {
  color: #e8dce4;
  font-family: 'Crimson Text', Georgia, serif;
  font-size: 1rem;
  margin: 0 0 4px;
}

.commande-date {
  color: #7a6070;
  font-family: 'Crimson Text', Georgia, serif;
  font-size: 0.85rem;
  margin: 0;
  font-style: italic;
}

.status-badge {
  color: #c8b8c0;
  padding: 5px 12px;
  border-radius: 2px;
  font-family: 'Crimson Text', Georgia, serif;
  font-size: 0.8rem;
  letter-spacing: 1px;
  text-transform: uppercase;
  border: 1px solid rgba(200, 184, 192, 0.1);
}

.commande-items h4 {
  font-family: 'Crimson Text', Georgia, serif;
  color: #7a6070;
  font-size: 0.8rem;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  margin: 0 0 12px;
  font-weight: 600;
}

.items-list {
  background: #0a0608;
  border: 1px solid #1a1018;
  border-radius: 2px;
  padding: 4px 0;
  margin-bottom: 20px;
}

.item-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 9px 16px;
  border-bottom: 1px solid #1a1018;
}

.item-row:last-child {
  border-bottom: none;
}

.item-nom {
  flex: 1;
  color: #c8b8c0;
  font-family: 'Crimson Text', Georgia, serif;
  font-size: 1rem;
}

.item-quantite {
  color: #7a6070;
  margin: 0 16px;
  font-family: 'Crimson Text', Georgia, serif;
  font-size: 0.95rem;
}

.item-prix {
  color: #8b0000;
  font-family: 'Crimson Text', Georgia, serif;
  font-weight: 600;
  min-width: 70px;
  text-align: right;
  font-size: 1rem;
}

.commande-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 16px;
  border-top: 1px solid #1a1018;
}

.commande-total {
  font-family: 'Crimson Text', Georgia, serif;
  color: #c8b8c0;
  font-size: 1.15rem;
}

.commande-total strong {
  color: #e8dce4;
}

.commande-actions {
  display: flex;
  gap: 10px;
}

.action-btn {
  padding: 8px 16px;
  border: 1px solid;
  border-radius: 2px;
  cursor: pointer;
  font-family: 'Crimson Text', Georgia, serif;
  font-size: 0.9rem;
  letter-spacing: 0.5px;
  transition: all 0.25s ease;
  background: transparent;
}

.pret-btn {
  border-color: #1a5c1a;
  color: #6abf69;
}

.pret-btn:hover {
  background: #1a5c1a;
  color: #c8b8c0;
  box-shadow: 0 0 12px rgba(26, 92, 26, 0.3);
  transform: translateY(-1px);
}

.supprimer-btn {
  border-color: #5c1a1a;
  color: #bf4040;
}

.supprimer-btn:hover {
  background: #8b0000;
  color: #e8dce4;
  border-color: #8b0000;
  box-shadow: 0 0 12px rgba(139, 0, 0, 0.3);
  transform: translateY(-1px);
}

@media (max-width: 768px) {
  .commande-header {
    flex-direction: column;
    gap: 14px;
  }

  .commande-footer {
    flex-direction: column;
    gap: 14px;
    text-align: center;
  }

  .commande-actions {
    justify-content: center;
  }

  .filter-section {
    flex-direction: column;
    align-items: stretch;
  }

  .gestion-header h1 {
    font-size: 2.1rem;
  }
}
</style>