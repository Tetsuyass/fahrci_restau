import { createApp } from 'vue'
import App from './App.vue'
import {createRouter, createWebHistory} from "vue-router";
import { routes } from './router/routes.js'
import { ref } from 'vue'

const router = createRouter({
    history: createWebHistory(),
    routes
})

// Shared state for provide/inject
const panier = ref([]);
const commandes = ref([]);

const app = createApp(App)
app.use(router)

// Provide shared state
app.provide('panier', panier)
app.provide('commandes', commandes)

app.mount('#app')
