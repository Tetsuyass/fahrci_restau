<script>
import {defineComponent} from "vue";
import Navi from "@/components/Navi.vue";
import RestauDescription from "@/components/ui/RestauDescription.vue";
import CarouselAccueil from "@/components/ui/CarouselAccueil.vue";
import Footer from "@/components/Footer.vue";

export default defineComponent({
  components: {Footer, CarouselAccueil, RestauDescription, Navi}
})
</script>

<template>
  <Navi />
  <CarouselAccueil />
  <RestauDescription />
  <Footer />
</template>

<style>
@import url('https://fonts.googleapis.com/css2?family=UnifrakturMaguntia&family=Crimson+Text:ital,wght@0,400;0,600;1,400&display=swap');

:root {
  --void: #0a0608;
  --abyss: #110d10;
  --shadow: #1a1018;
  --crimson: #8b0000;
  --blood: #c0001a;
  --scarlet: #e8001f;
  --ash: #3d2b35;
  --bone: #c8b8c0;
  --pale: #e8dce4;
  --violet: #2d0a2e;
  --amethyst: #7b2d8b;
  --font-gothic: 'UnifrakturMaguntia', cursive;
  --font-body: 'Crimson Text', Georgia, serif;
}

*, *::before, *::after {
  box-sizing: border-box;
}

body {
  background-color: var(--void);
  color: var(--pale);
  font-family: var(--font-body);
  margin: 0;
  background-image:
      radial-gradient(ellipse at 20% 50%, rgba(139, 0, 0, 0.04) 0%, transparent 60%),
      radial-gradient(ellipse at 80% 20%, rgba(45, 10, 46, 0.08) 0%, transparent 50%);
  min-height: 100vh;
}
</style>