<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import { login, loginError } from "@/store/auth.js";

const username = ref("");
const password = ref("");
const isLoading = ref(false);
const router = useRouter();

const handleLogin = async () => {
  if (!username.value.trim() || !password.value.trim()) return;

  isLoading.value = true;

  // Légère pause pour l'effet (à remplacer par await fetch(...) pour un vrai backend)
  await new Promise(resolve => setTimeout(resolve, 400));

  const success = login(username.value.trim(), password.value);

  isLoading.value = false;

  if (success) {
    router.push("/");
  }
};
</script>

<template>
  <div class="login-wrapper">
    <div class="sigil-ring"></div>

    <div class="login-card">
      <router-link to="/" class="logo-link">
        <img src="@/assets/frieren_chat.jpg" alt="logo_restaurant" class="logo-img">
      </router-link>

      <div class="rune-divider">
        <span>☽ ✦ ☾</span>
      </div>

      <h1 class="login-title">Accès Interdit</h1>
      <p class="login-subtitle">Seuls les élus peuvent entrer</p>

      <form class="login-form" @submit.prevent="handleLogin">
        <div class="field-group">
          <label for="user-name" class="field-label">Nom d'utilisateur</label>
          <input
              type="text"
              id="user-name"
              v-model="username"
              placeholder="John Doe..."
              class="field-input"
              autocomplete="username"
              :disabled="isLoading"
          >
        </div>

        <div class="field-group">
          <label for="password" class="field-label">Mot de passe</label>
          <input
              type="password"
              id="password"
              v-model="password"
              placeholder="Mdp super élaboré..."
              class="field-input"
              autocomplete="current-password"
              :disabled="isLoading"
          >
        </div>

        <div class="error-message" v-if="loginError">
          <span class="error-icon">⚠</span>
          {{ loginError }}
        </div>

        <button type="submit" class="submit-btn" :disabled="isLoading || !username || !password">
          <span class="btn-glow"></span>
          <span v-if="isLoading" class="loading-dots">
            <span></span><span></span><span></span>
          </span>
          <span v-else>Se connecter</span>
        </button>
      </form>

      <div class="rune-divider bottom">
        <span>⛧ ✦ ⛧</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=UnifrakturMaguntia&family=Crimson+Text:ital,wght@0,400;0,600;1,400&display=swap');

.login-wrapper {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #0a0608;
  background-image:
      radial-gradient(ellipse at 50% 0%, rgba(139,0,0,0.18) 0%, transparent 60%),
      radial-gradient(ellipse at 50% 100%, rgba(45,10,46,0.2) 0%, transparent 60%);
  position: relative;
  overflow: hidden;
}

.sigil-ring {
  position: absolute;
  width: 600px;
  height: 600px;
  border-radius: 50%;
  border: 1px solid rgba(139, 0, 0, 0.12);
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  animation: rotate 40s linear infinite;
}
.sigil-ring::before {
  content: '';
  position: absolute;
  inset: 30px;
  border-radius: 50%;
  border: 1px solid rgba(123, 45, 139, 0.1);
  animation: rotate 25s linear infinite reverse;
}
.sigil-ring::after {
  content: '';
  position: absolute;
  inset: 70px;
  border-radius: 50%;
  border: 1px dashed rgba(139, 0, 0, 0.08);
  animation: rotate 60s linear infinite;
}

@keyframes rotate {
  from { transform: translate(-50%, -50%) rotate(0deg); }
  to   { transform: translate(-50%, -50%) rotate(360deg); }
}

.login-card {
  position: relative;
  z-index: 10;
  background: linear-gradient(160deg, #150d14 0%, #0f090e 100%);
  border: 1px solid rgba(139, 0, 0, 0.3);
  border-radius: 4px;
  padding: 50px 45px 40px;
  width: 100%;
  max-width: 420px;
  box-shadow:
      0 0 40px rgba(139, 0, 0, 0.12),
      0 0 80px rgba(0, 0, 0, 0.6),
      inset 0 1px 0 rgba(200, 184, 192, 0.06);
}

.logo-link {
  display: block;
  text-align: center;
  margin-bottom: 20px;
}
.logo-img {
  width: 90px;
  height: 90px;
  border-radius: 50%;
  border: 2px solid #8b0000;
  object-fit: cover;
  filter: grayscale(30%) contrast(1.1);
  box-shadow: 0 0 20px rgba(139, 0, 0, 0.4);
}

.rune-divider {
  text-align: center;
  color: #8b0000;
  font-size: 0.9rem;
  letter-spacing: 8px;
  margin: 16px 0;
  opacity: 0.7;
}
.rune-divider.bottom {
  margin-top: 24px;
  margin-bottom: 0;
  color: #3d2b35;
}

.login-title {
  font-family: 'UnifrakturMaguntia', cursive;
  color: #c0001a;
  font-size: 2.4rem;
  text-align: center;
  margin: 0 0 6px;
  letter-spacing: 2px;
  text-shadow: 0 0 20px rgba(192, 0, 26, 0.5);
}
.login-subtitle {
  font-family: 'Crimson Text', Georgia, serif;
  color: #7a6070;
  text-align: center;
  font-style: italic;
  font-size: 1rem;
  margin: 0 0 30px;
}

.login-form {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.field-group {
  display: flex;
  flex-direction: column;
  gap: 7px;
}
.field-label {
  font-family: 'Crimson Text', Georgia, serif;
  color: #c8b8c0;
  letter-spacing: 1px;
  text-transform: uppercase;
  font-size: 0.75rem;
}
.field-input {
  background: #0a0608;
  border: 1px solid #3d2b35;
  border-radius: 2px;
  color: #e8dce4;
  font-family: 'Crimson Text', Georgia, serif;
  font-size: 1rem;
  padding: 12px 16px;
  outline: none;
  transition: border-color 0.3s, box-shadow 0.3s;
}
.field-input::placeholder { color: #3d2b35; }
.field-input:focus {
  border-color: #8b0000;
  box-shadow: 0 0 12px rgba(139, 0, 0, 0.2), inset 0 0 8px rgba(139, 0, 0, 0.05);
}
.field-input:disabled { opacity: 0.5; cursor: not-allowed; }

.error-message {
  display: flex;
  align-items: center;
  gap: 8px;
  background: rgba(139, 0, 0, 0.1);
  border: 1px solid rgba(139, 0, 0, 0.35);
  border-radius: 2px;
  color: #bf4040;
  font-family: 'Crimson Text', Georgia, serif;
  font-size: 0.92rem;
  font-style: italic;
  padding: 10px 14px;
  animation: fadeIn 0.3s ease;
}
.error-icon { font-size: 0.9rem; flex-shrink: 0; }

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(-4px); }
  to   { opacity: 1; transform: translateY(0); }
}

.submit-btn {
  position: relative;
  background: #8b0000;
  color: #e8dce4;
  border: 1px solid #c0001a;
  border-radius: 2px;
  font-family: 'Crimson Text', Georgia, serif;
  font-size: 1.1rem;
  letter-spacing: 2px;
  text-transform: uppercase;
  padding: 14px;
  cursor: pointer;
  margin-top: 8px;
  overflow: hidden;
  transition: background 0.3s, box-shadow 0.3s, transform 0.2s, opacity 0.3s;
}
.submit-btn:hover:not(:disabled) {
  background: #c0001a;
  box-shadow: 0 0 25px rgba(192, 0, 26, 0.4);
  transform: translateY(-1px);
}
.submit-btn:disabled { opacity: 0.4; cursor: not-allowed; }

.btn-glow {
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.04), transparent);
  transform: translateX(-100%);
  transition: transform 0.5s;
}
.submit-btn:hover:not(:disabled) .btn-glow { transform: translateX(100%); }

.loading-dots {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
}
.loading-dots span {
  width: 6px;
  height: 6px;
  background: #e8dce4;
  border-radius: 50%;
  animation: dot-pulse 1.2s ease-in-out infinite;
}
.loading-dots span:nth-child(2) { animation-delay: 0.2s; }
.loading-dots span:nth-child(3) { animation-delay: 0.4s; }

@keyframes dot-pulse {
  0%, 80%, 100% { transform: scale(0.6); opacity: 0.4; }
  40% { transform: scale(1); opacity: 1; }
}
</style>