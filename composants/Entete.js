/**
 * Crée la structure de l’en-tête et la barre de navigation de l'application.
 *
 * Cette fonction initialise l'en-tête de l'application et configure la barre de navigation.
 * Lorsque l'utilisateur sélectionne une page dans la barre de navigation, le contenu de
 * `PageConteneur` est mis à jour pour afficher la page correspondante.
 */

import BarreNavigation from "./BarreNav.js";

export default function Entete() {
    //----- 1.. Créer l'élément HTML <div> #entete 
    const divEntete = document.createElement('div');
    divEntete.id = "entete";

    //----- 2.. Comtemu de l'entete
    const renduBarreNav = BarreNavigation();
    divEntete.appendChild(renduBarreNav);

    //----- 4.. Rendu de la fonction Entete 
    return divEntete;
}
