<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const currentIndex = ref(0)
let interval = null
let slider = null
let slides = []

function showSlide(index, withTransition = true) {
  const offset = -index * 100
  slider.style.transition = withTransition ? "transform 0.6s cubic-bezier(0.77,0,0.175,1)" : "none"
  slider.style.transform = `translateX(${offset}%)`
  if (index < slides.length - 1) {
    currentIndex.value = index
  }
}

function nextSlide() {
  currentIndex.value++
  showSlide(currentIndex.value)
  if (currentIndex.value === slides.length - 1) {
    setTimeout(() => {
      showSlide(0, false)
      currentIndex.value = 0
    }, 600)
  }
}

function startAutoSlide() {
  interval = setInterval(nextSlide, 5000)
}

onMounted(() => {
  slider = document.querySelector(".carousel-slider")
  slides = document.querySelectorAll(".carousel-item")
  if (slides.length === 0) return
  const firstClone = slides[0].cloneNode(true)
  slider.appendChild(firstClone)
  slides = document.querySelectorAll(".carousel-item")
  showSlide(currentIndex.value)
  startAutoSlide()
})

onUnmounted(() => {
  clearInterval(interval)
})
</script>

<template>
  <div class="carousel-section">
    <div class="carousel-heading">
      <span class="heading-rune">☽</span>
      <h2 class="carousel-title">Bienvenue à FAHRCI</h2>
      <span class="heading-rune">☾</span>
    </div>

    <div class="carousel-wrapper">
      <div class="carousel-slider">
        <div class="carousel-item" id="carousel-item1">
          <div class="carousel-item-image">
            <img src="@/assets/frieren_chat.jpg" alt="Carousel image 1">
            <div class="img-overlay"></div>
          </div>
          <div class="carousel-item-body">
            <div class="carousel-item-titre"><h3>Tteokbokki</h3></div>
            <div class="carousel-item-description"><p>Des galettes de riz brûlantes comme l'enfer</p></div>
          </div>
        </div>
        <div class="carousel-item" id="carousel-item2">
          <div class="carousel-item-image">
            <img src="@/assets/frieren_chat.jpg" alt="Carousel image 2">
            <div class="img-overlay"></div>
          </div>
          <div class="carousel-item-body">
            <div class="carousel-item-titre"><h3>Nouilles</h3></div>
            <div class="carousel-item-description"><p>Des fils d'ombre dans un bouillon obscur</p></div>
          </div>
        </div>
        <div class="carousel-item" id="carousel-item3">
          <div class="carousel-item-image">
            <img src="@/assets/frieren_chat.jpg" alt="Carousel image 3">
            <div class="img-overlay"></div>
          </div>
          <div class="carousel-item-body">
            <div class="carousel-item-titre"><h3>Corn dogs</h3></div>
            <div class="carousel-item-description"><p>Le péché mignon du côté obscur</p></div>
          </div>
        </div>
        <div class="carousel-item" id="carousel-item4">
          <div class="carousel-item-image">
            <img src="@/assets/frieren_chat.jpg" alt="Carousel image 4">
            <div class="img-overlay"></div>
          </div>
          <div class="carousel-item-body">
            <div class="carousel-item-titre"><h3>Poulet frit</h3></div>
            <div class="carousel-item-description"><p>Croustillant. Sombre. Irrésistible.</p></div>
          </div>
        </div>
        <div class="carousel-item" id="carousel-item5">
          <div class="carousel-item-image">
            <img src="@/assets/frieren_chat.jpg" alt="Carousel image 5">
            <div class="img-overlay"></div>
          </div>
          <div class="carousel-item-body">
            <div class="carousel-item-titre"><h3>Kimchi</h3></div>
            <div class="carousel-item-description"><p>La fermentation comme rituel ancestral</p></div>
          </div>
        </div>
      </div>

      <!-- Dot indicators -->
      <div class="carousel-dots">
        <span
            v-for="i in 5"
            :key="i"
            class="dot"
            :class="{ active: currentIndex === i - 1 }"
        ></span>
      </div>
    </div>
  </div>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=UnifrakturMaguntia&family=Crimson+Text:ital,wght@0,400;0,600;1,400&display=swap');

.carousel-section {
  background: #0a0608;
  padding: 40px 0 0;
}

.carousel-heading {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
  margin-bottom: 28px;
  padding: 0 20px;
}

.carousel-title {
  font-family: 'UnifrakturMaguntia', cursive;
  font-size: 2.2rem;
  color: #c8b8c0;
  margin: 0;
  letter-spacing: 3px;
  text-shadow: 0 0 24px rgba(139,0,0,0.45);
}

.heading-rune {
  color: #8b0000;
  font-size: 1.2rem;
  opacity: 0.6;
}

.carousel-wrapper {
  width: 100%;
  overflow: hidden;
  position: relative;
  border-top: 1px solid #3d2b35;
  border-bottom: 1px solid #3d2b35;
}

.carousel-slider {
  display: flex;
  width: 100%;
}

.carousel-item {
  min-width: 100%;
  flex-shrink: 0;
  position: relative;
}

.carousel-item-image {
  width: 100%;
  height: 420px;
  overflow: hidden;
  position: relative;
}

.carousel-item-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: grayscale(50%) contrast(1.05) brightness(0.7);
  transition: filter 0.4s ease;
}

.img-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
      to bottom,
      rgba(10, 6, 8, 0.1) 0%,
      rgba(10, 6, 8, 0.2) 50%,
      rgba(10, 6, 8, 0.85) 100%
  );
}

.carousel-item-body {
  position: absolute;
  bottom: 50px;
  left: 0;
  right: 0;
  text-align: center;
  padding: 0 20px;
  z-index: 2;
}

.carousel-item-titre h3 {
  font-family: 'UnifrakturMaguntia', cursive;
  font-size: 2.6rem;
  color: #c8b8c0;
  margin: 0 0 8px;
  text-shadow: 0 0 30px rgba(139,0,0,0.6), 0 2px 8px rgba(0,0,0,0.8);
  letter-spacing: 3px;
}

.carousel-item-description p {
  font-family: 'Crimson Text', Georgia, serif;
  font-style: italic;
  color: #7a6070;
  font-size: 1.05rem;
  margin: 0;
  letter-spacing: 1px;
}

.carousel-dots {
  position: absolute;
  bottom: 16px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 8px;
  z-index: 10;
}

.dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #3d2b35;
  transition: all 0.3s ease;
}
.dot.active {
  background: #8b0000;
  width: 20px;
  border-radius: 3px;
  box-shadow: 0 0 8px rgba(139,0,0,0.5);
}

@media (max-width: 768px) {
  .carousel-item-image { height: 280px; }
  .carousel-title { font-size: 1.6rem; }
  .carousel-item-titre h3 { font-size: 1.8rem; }
}
</style>