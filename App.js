/**
 * App.js
 * Composant principal de l’application SPA.
 *
 * - Centralise la structure générale de l’application
 * - Gère l’affichage des différentes pages (Accueil, Services, Contact)
 * - Orchestre les composants de l’application
 * - Retourne le contenu principal à injecter dans la balise "root" : 
 */

export default function App() {
    const renduApp = document.createElement("div");

    renduApp.innerHTML = "\
        <h1>Application SPA</h1>\
        <p>Structure SPA basée sur les composants</p>\
        ";

    //Rendu du composant App
    return renduApp;

}
