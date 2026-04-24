<script>
import { defineComponent } from "vue";

export default defineComponent({
  name: "PanierItem",
  props: {
    item: {
      type: Object,
      required: true
    }
  },
  emits: ['modifier-quantite', 'supprimer-item'],
  methods: {
    modifierQuantite(change) {
      this.$emit('modifier-quantite', this.item.nom_plat, change);
    },
    supprimerItem() {
      this.$emit('supprimer-item', this.item.nom_plat);
    }
  },
  computed: {
    totalItem() {
      return (this.item.prix * this.item.quantite).toFixed(2);
    }
  }
});
</script>

<template>
  <div class="panier-item">
    <div class="item-info">
      <h4 class="item-nom">{{ item.nom_plat }}</h4>
      <p class="item-prix-unitaire">{{ item.prix.toFixed(2) }} € / unité</p>
    </div>

    <div class="item-quantite">
      <button @click="modifierQuantite(-1)" class="quantite-btn minus" :disabled="item.quantite <= 1">−</button>
      <span class="quantite-valeur">{{ item.quantite }}</span>
      <button @click="modifierQuantite(1)" class="quantite-btn plus">+</button>
    </div>

    <div class="item-total">
      <span class="total-prix">{{ totalItem }} €</span>
    </div>

    <button @click="supprimerItem" class="supprimer-btn" title="Supprimer">✕</button>
  </div>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Crimson+Text:ital,wght@0,400;0,600;1,400&display=swap');

.panier-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 18px;
  margin: 8px 0;
  background: #0a0608;
  border: 1px solid #3d2b35;
  border-left: 2px solid #8b0000;
  border-radius: 2px;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
}
.panier-item::after {
  content: '';
  position: absolute;
  top: 0; left: 0; right: 0;
  height: 1px;
  background: linear-gradient(90deg, #8b0000, transparent);
  opacity: 0;
  transition: opacity 0.3s;
}
.panier-item:hover {
  border-color: #8b0000;
  box-shadow: 0 0 16px rgba(139,0,0,0.1);
}
.panier-item:hover::after { opacity: 1; }

.item-info {
  flex: 1;
  min-width: 150px;
}
.item-nom {
  font-family: 'Crimson Text', Georgia, serif;
  color: #c8b8c0;
  font-size: 1.05rem;
  font-weight: 600;
  margin: 0 0 4px;
}
.item-prix-unitaire {
  font-family: 'Crimson Text', Georgia, serif;
  color: #7a6070;
  font-size: 0.85rem;
  margin: 0;
  font-style: italic;
}

.item-quantite {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 0 20px;
}

.quantite-btn {
  width: 28px;
  height: 28px;
  background: transparent;
  border: 1px solid #3d2b35;
  border-radius: 2px;
  color: #c8b8c0;
  cursor: pointer;
  font-size: 1rem;
  font-weight: bold;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.25s ease;
  line-height: 1;
}
.quantite-btn:hover:not(:disabled) {
  border-color: #8b0000;
  color: #e8dce4;
  box-shadow: 0 0 8px rgba(139,0,0,0.2);
}
.quantite-btn:disabled {
  opacity: 0.25;
  cursor: not-allowed;
}

.quantite-valeur {
  font-family: 'Crimson Text', Georgia, serif;
  color: #c8b8c0;
  font-size: 1.05rem;
  min-width: 24px;
  text-align: center;
  font-weight: 600;
}

.item-total {
  min-width: 70px;
  text-align: right;
  margin: 0 16px;
}
.total-prix {
  font-family: 'Crimson Text', Georgia, serif;
  color: #8b0000;
  font-size: 1.1rem;
  font-weight: 600;
}

.supprimer-btn {
  width: 30px;
  height: 30px;
  background: transparent;
  border: 1px solid #5c1a1a;
  border-radius: 2px;
  color: #bf4040;
  cursor: pointer;
  font-size: 0.9rem;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.25s ease;
}
.supprimer-btn:hover {
  background: #8b0000;
  border-color: #8b0000;
  color: #e8dce4;
  box-shadow: 0 0 10px rgba(139,0,0,0.3);
  transform: rotate(90deg);
}

@media (max-width: 768px) {
  .panier-item { flex-direction: column; align-items: stretch; gap: 12px; }
  .item-quantite { margin: 0; justify-content: center; }
  .item-total { margin: 0; text-align: center; }
  .supprimer-btn { align-self: center; }
}
</style>