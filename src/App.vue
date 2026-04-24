<script setup>
import Accueil from "@/views/Accueil.vue";
import { onMounted } from 'vue';

onMounted(() => {
  console.log("Les moules sont prêtes");
});
</script>

<template>
  <router-view></router-view>
</template>

