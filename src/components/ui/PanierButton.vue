<script>
import { defineComponent } from "vue";

export default defineComponent({
  name: "PanierButton"
});
</script>

<template>
  <button class="panier-btn">
    🛒 Panier
  </button>
</template>

<style scoped>
.panier-btn {
  background: linear-gradient(135deg, #ff6b6b, #ff5252);
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 25px;
  cursor: pointer;
  font-weight: bold;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(255, 107, 107, 0.3);
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 1rem;
}

.panier-btn:hover {
  background: linear-gradient(135deg, #ff5252, #ff3838);
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(255, 107, 107, 0.4);
}

.panier-btn:active {
  transform: translateY(0);
}
</style>
