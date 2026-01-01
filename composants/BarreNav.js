/**
 * Crée la barre de navigation de l’application.
 *
 * Cette fonction génère les éléments du menu de navigation (liens ou boutons)
 * permettant à l’utilisateur de naviguer entre les différentes pages de l’application.
 * Chaque action de navigation déclenche le changement du contenu affiché
 * dans le conteneur principal de la page.
 */

import { Page } from "../App.js";

//List des liens de navigation
const links = [
    { name: 'Accueil', page: 'accueil' },
    { name: 'Services', page: 'services' },
    { name: 'Contact', page: 'contact' }
];

export default function BarreNavigation(link) {



    //----- 2..  Création de la structure de la barre de navigation
    const nav = document.createElement('nav');
    // Création de la list de navigation
    const ul = document.createElement('ul');
    // Création des éléments de la list avec les liens
    links.forEach(link => {
        const li = document.createElement('li');
        const a = document.createElement('a');
        a.textContent = link.name;
        // Gestionnaire d’événements pour les clics sur la barre de navigation
        a.onclick = function () {
            // Appelle des fonctions qui génèrent le contenu des pages Accueil, Services et Contact.
            Page(link.page);
        };
        li.appendChild(a);
        ul.appendChild(li);
    });
    nav.appendChild(ul);

    //----- 3.. Rendu de la fonction BarreNavigation
    return nav;
}

