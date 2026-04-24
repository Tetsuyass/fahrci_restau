import Accueil from "@/views/Accueil.vue";
import Login from "@/views/Login.vue";
import Panier from "@/views/Panier.vue";
import Menu from "@/views/Menu.vue";
import GestionCommandes from "@/views/GestionCommandes.vue";
import NotFound from "@/views/NotFound.vue";

export const routes = [
    {path: '/', component: Accueil},
    {path: '/login', component: Login},
    {path: '/panier', component: Panier},
    {path: '/menu', component: Menu},
    {path: '/gestion-commandes', component: GestionCommandes},
    {path: '/not-found', component: NotFound}
]