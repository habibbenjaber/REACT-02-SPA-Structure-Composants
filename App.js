/**
 * App.js
 * Composant principal de l’application SPA.
 *
 * - Centralise la structure générale de l’application
 * - Gère l’affichage des différentes pages (Accueil, Services, Contact)
 * - Orchestre les composants de l’application
 * - Retourne le contenu principal à injecter dans la balise "root" : 
 */
import Entete from "./composants/Entete.js";
import PiedPage from "./composants/PiedPage.js";

export default function App() {
    const renduApp = document.createElement("div");

    const renduEntete = Entete();
    const renduPiedPage = PiedPage();

    renduApp.appendChild(renduEntete);
    renduApp.appendChild(renduPiedPage);

    //Rendu du composant App
    return renduApp;

}
