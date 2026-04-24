<script>
import { defineComponent } from "vue";
import { useRouter } from "vue-router";
import { logout } from "@/store/auth.js";

export default defineComponent({
  name: "LogoutButton",
  setup() {
    const router = useRouter();
    
    const handleLogout = () => {
      logout();
      router.push("/");
    };
    
    return { handleLogout };
  }
});
</script>

<template>
  <button @click="handleLogout" class="logout-btn">
    🚪 Déconnexion
  </button>
</template>

<style scoped>
.logout-btn {
  background: linear-gradient(135deg, #f44336, #d32f2f);
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 25px;
  cursor: pointer;
  font-weight: bold;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(244, 67, 54, 0.3);
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 1rem;
}

.logout-btn:hover {
  background: linear-gradient(135deg, #d32f2f, #b71c1c);
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(244, 67, 54, 0.4);
}

.logout-btn:active {
  transform: translateY(0);
}
</style>
