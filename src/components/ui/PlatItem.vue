<script>
import { defineComponent } from "vue";

export default defineComponent({
  name: "Gourmet",
  props: {
    plat: {
      type: Object,
      required: true
    }
  },
  emits: ['festoyons'],
  methods: {
    ajouterAuPanier() {
      this.$emit('festoyons', this.plat);
    }
  }
});
</script>

<template>
  <div class="plat-item">
    <div class="plat-image">
      <img :src="plat.img_path" :alt="plat.nom_plat" />
      <div class="img-veil"></div>
    </div>
    <div class="plat-info">
      <h3 class="plat-nom">{{ plat.nom_plat }}</h3>
      <p class="plat-description">{{ plat.description }}</p>

      <div class="plat-ingredients">
        <span v-for="ingredient in plat.ingredients" :key="ingredient" class="ingredient-tag">
          {{ ingredient }}
        </span>
      </div>

      <div class="plat-badges">
        <span v-for="badge in plat.badges" :key="badge" class="badge">{{ badge }}</span>
      </div>

      <div class="plat-footer">
        <span class="plat-prix">{{ plat.prix.toFixed(2) }} €</span>
        <button @click="ajouterAuPanier" class="ajouter-btn">
          <span class="btn-symbol">✦</span>
          Ajouter
        </button>
      </div>
    </div>
    <slot name="victuaille"></slot>
  </div>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=UnifrakturMaguntia&family=Crimson+Text:ital,wght@0,400;0,600;1,400&display=swap');

.plat-item {
  background: #110d10;
  border: 1px solid #3d2b35;
  border-radius: 3px;
  overflow: hidden;
  transition: all 0.35s ease;
  position: relative;
}

.plat-item::before {
  content: '';
  position: absolute;
  top: 0; left: 0; right: 0;
  height: 2px;
  background: linear-gradient(90deg, transparent, #8b0000, transparent);
  opacity: 0;
  transition: opacity 0.3s;
  z-index: 2;
}
.plat-item:hover {
  border-color: #8b0000;
  box-shadow: 0 0 24px rgba(139,0,0,0.12), 0 8px 32px rgba(0,0,0,0.5);
  transform: translateY(-4px);
}
.plat-item:hover::before { opacity: 1; }

.plat-image {
  width: 100%;
  height: 200px;
  overflow: hidden;
  position: relative;
}
.plat-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: grayscale(45%) contrast(1.05) brightness(0.75);
  transition: filter 0.4s ease, transform 0.4s ease;
}
.plat-item:hover .plat-image img {
  filter: grayscale(20%) contrast(1.05) brightness(0.85);
  transform: scale(1.04);
}
.img-veil {
  position: absolute;
  inset: 0;
  background: linear-gradient(to bottom, rgba(10,6,8,0) 40%, rgba(17,13,16,0.9) 100%);
}

.plat-info {
  padding: 18px 20px 20px;
}

.plat-nom {
  font-family: 'UnifrakturMaguntia', cursive;
  color: #c8b8c0;
  font-size: 1.55rem;
  margin: 0 0 8px;
  letter-spacing: 1px;
  text-shadow: 0 0 16px rgba(139,0,0,0.35);
}

.plat-description {
  font-family: 'Crimson Text', Georgia, serif;
  color: #7a6070;
  font-size: 0.95rem;
  line-height: 1.6;
  font-style: italic;
  margin: 0 0 14px;
}

.plat-ingredients {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  margin-bottom: 10px;
}
.ingredient-tag {
  background: #0a0608;
  color: #7a6070;
  border: 1px solid #1a1018;
  border-radius: 2px;
  font-family: 'Crimson Text', Georgia, serif;
  font-size: 0.75rem;
  padding: 2px 8px;
  letter-spacing: 0.5px;
}

.plat-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  margin-bottom: 16px;
}
.badge {
  background: rgba(45, 10, 46, 0.5);
  color: #9b5ca5;
  border: 1px solid #3d1040;
  border-radius: 2px;
  font-family: 'Crimson Text', Georgia, serif;
  font-size: 0.75rem;
  padding: 2px 9px;
  letter-spacing: 0.5px;
  text-transform: uppercase;
}

.plat-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 14px;
  border-top: 1px solid #1a1018;
}

.plat-prix {
  font-family: 'UnifrakturMaguntia', cursive;
  color: #c8b8c0;
  font-size: 1.5rem;
  text-shadow: 0 0 12px rgba(139,0,0,0.3);
}

.ajouter-btn {
  display: flex;
  align-items: center;
  gap: 6px;
  background: transparent;
  color: #c8b8c0;
  border: 1px solid #8b0000;
  border-radius: 2px;
  font-family: 'Crimson Text', Georgia, serif;
  font-size: 0.9rem;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  padding: 8px 16px;
  cursor: pointer;
  transition: all 0.3s ease;
}
.ajouter-btn:hover {
  background: #8b0000;
  color: #e8dce4;
  box-shadow: 0 0 16px rgba(139,0,0,0.3);
  transform: translateY(-1px);
}
.ajouter-btn:active { transform: scale(0.97); }

.btn-symbol {
  color: #8b0000;
  font-size: 0.7rem;
  transition: color 0.3s;
}
.ajouter-btn:hover .btn-symbol { color: #e8dce4; }
</style>