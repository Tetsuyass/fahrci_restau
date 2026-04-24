# Restaurant FAHRCI

Application de gestion de restaurant coréen développée avec Vue.js 3.

## Fonctionnalités

- **Menu** : Affichage des plats avec ajout au panier
- **Panier** : Gestion des quantités et calcul du total
- **Commandes** : Interface admin pour suivre les commandes
- **Design** : Style coréen avec animations et responsive

## Structure technique

- **Vue 3** : Composition API avec directives (v-for, v-if, v-bind)
- **Vue Router** : Navigation entre les pages
- **Provide/Inject** : Partage d'état entre composants
- **LocalStorage** : Persistance des données
- **Composants** : PlatItem ("Gourmet"), PanierItem avec events ("festoyons") et slots ("victuaille")
- **Watchers** : Mise à jour dynamique du panier
- **Lifecycle** : Hook mounted avec console.log "Les moules sont prêtes"

## Installation

```bash
npm install
npm run dev
```

## Auteurs

Thibaut MINARD, Vincent HOEBLER, Nikola TODOROVIC, Ismael DIALLO

Repo git : https://github.com/Tetsuyass/fahrci_restau

# CE REPO EST UN CLONE D'UN REPO CASSé DONC UNE SEULE PERSONNE A FAIT TOUS LES COMMITS. TOUS LES MEMBRES DU GROUPE ONT TRAVAILLéS